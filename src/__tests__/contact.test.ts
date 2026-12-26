import { beforeEach, describe, expect, it, vi } from "vitest";
import { contactSchema } from "@/schemas/contact";
import { sendContactAction } from "@/utils/send-contact";
import { resetRateLimitForTests } from "@/utils/rate-limit";

const mockSend = vi.fn();
const mockHeadersGet = vi.fn();

vi.mock("resend", () => ({
  Resend: class {
    emails = {
      send: mockSend,
    };
  },
}));

vi.mock("next/headers", () => ({
  headers: vi.fn(async () => ({
    get: mockHeadersGet,
  })),
}));

vi.mock("@/config/contact.server", () => ({
  getContactRecipient: vi.fn(),
}));

import { getContactRecipient } from "@/config/contact.server";

const validPayload = {
  name: "Jane Doe",
  email: "jane@example.com",
  message: "Hello, I would like to discuss a frontend project.",
};

describe("contactSchema", () => {
  it("accepts a valid payload", () => {
    expect(contactSchema.safeParse(validPayload).success).toBe(true);
  });

  it("rejects short name, invalid email, and short message", () => {
    const result = contactSchema.safeParse({
      name: "J",
      email: "not-an-email",
      message: "short",
    });
    expect(result.success).toBe(false);
  });
});

describe("sendContactAction", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    resetRateLimitForTests();
    mockHeadersGet.mockImplementation((key: string) =>
      key === "x-forwarded-for" ? "198.51.100.10" : null,
    );
    vi.mocked(getContactRecipient).mockReturnValue("owner@example.com");
    mockSend.mockResolvedValue({ error: null });
    delete process.env.RESEND_FROM_EMAIL;
  });

  it("returns error for invalid form data", async () => {
    const result = await sendContactAction({
      name: "A",
      email: "bad",
      message: "hi",
    });
    expect(result).toEqual({ success: false, error: "Invalid form data." });
    expect(mockSend).not.toHaveBeenCalled();
  });

  it("fakes success and drops email when honeypot is filled", async () => {
    const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});
    const result = await sendContactAction({
      ...validPayload,
      contact_ref: "bot-value",
    });
    expect(result).toEqual({ success: true });
    expect(mockSend).not.toHaveBeenCalled();
    warnSpy.mockRestore();
  });

  it("returns generic error when CONTACT_EMAIL is missing", async () => {
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    vi.mocked(getContactRecipient).mockReturnValue(null);
    const result = await sendContactAction(validPayload);
    expect(result).toEqual({ success: false, error: "Internal server error." });
    expect(mockSend).not.toHaveBeenCalled();
    errorSpy.mockRestore();
  });

  it("escapes HTML in body and strips newlines from subject", async () => {
    process.env.RESEND_FROM_EMAIL = "Portfolio <hello@example.com>";
    const result = await sendContactAction({
      name: "Jane\r\nBcc: evil@example.com",
      email: "jane@example.com",
      message: "<script>alert('xss')</script> Hello world!",
    });

    expect(result).toEqual({ success: true });
    expect(mockSend).toHaveBeenCalledTimes(1);
    const sent = mockSend.mock.calls[0][0];
    expect(sent.from).toBe("Portfolio <hello@example.com>");
    expect(sent.subject).not.toMatch(/[\r\n]/);
    expect(sent.html).not.toContain("<script>");
    expect(sent.html).toContain("&lt;script&gt;");
  });

  it("handles Resend API errors gracefully", async () => {
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    mockSend.mockResolvedValueOnce({ error: { message: "Resend down" } });
    const result = await sendContactAction(validPayload);
    expect(result).toEqual({
      success: false,
      error: "Could not send the email.",
    });
    errorSpy.mockRestore();
  });

  it("rate limits after 5 requests from the same IP", async () => {
    for (let i = 0; i < 5; i += 1) {
      const res = await sendContactAction(validPayload);
      expect(res.success).toBe(true);
    }

    const blocked = await sendContactAction(validPayload);
    expect(blocked).toEqual({
      success: false,
      error: "Too many requests. Please try again later.",
    });
    expect(mockSend).toHaveBeenCalledTimes(5);
  });
});
