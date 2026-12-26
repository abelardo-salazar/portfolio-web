import { beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";

const mockRevalidateTag = vi.fn();
const mockParseBody = vi.fn();

vi.mock("next/cache", () => ({
  revalidateTag: (...args: unknown[]) => mockRevalidateTag(...args),
}));

vi.mock("next-sanity/webhook", () => ({
  parseBody: (...args: unknown[]) => mockParseBody(...args),
}));

import { POST } from "@/app/api/revalidate/route";

const makeRequest = () =>
  new NextRequest("http://localhost:3000/api/revalidate", {
    method: "POST",
  });

describe("POST /api/revalidate", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    process.env.SANITY_REVALIDATE_SECRET = "test-secret";
  });

  it("returns 500 when SANITY_REVALIDATE_SECRET is not set", async () => {
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    delete process.env.SANITY_REVALIDATE_SECRET;
    const res = await POST(makeRequest());
    expect(res.status).toBe(500);
    expect(await res.text()).toBe("Webhook not configured");
    expect(mockParseBody).not.toHaveBeenCalled();
    errorSpy.mockRestore();
  });

  it("returns 401 when signature is invalid", async () => {
    mockParseBody.mockResolvedValue({ isValidSignature: false, body: null });
    const res = await POST(makeRequest());
    expect(res.status).toBe(401);
    expect(mockRevalidateTag).not.toHaveBeenCalled();
  });

  it("returns 400 when _type is missing or not allowlisted", async () => {
    mockParseBody.mockResolvedValue({
      isValidSignature: true,
      body: { _type: "unknownType" },
    });
    const res = await POST(makeRequest());
    expect(res.status).toBe(400);
    expect(mockRevalidateTag).not.toHaveBeenCalled();
  });

  it("revalidates tag and returns 200 for allowlisted _type", async () => {
    const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});
    mockParseBody.mockResolvedValue({
      isValidSignature: true,
      body: { _type: "project" },
    });
    const res = await POST(makeRequest());
    expect(res.status).toBe(200);
    expect(mockRevalidateTag).toHaveBeenCalledWith("project", "max");
    const json = await res.json();
    expect(json.revalidated).toBe(true);
    expect(json.type).toBe("project");
    logSpy.mockRestore();
  });

  it("returns generic 500 without leaking error details", async () => {
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    mockParseBody.mockRejectedValue(new Error("sensitive internal detail"));
    const res = await POST(makeRequest());
    expect(res.status).toBe(500);
    expect(await res.text()).toBe("Internal server error");
    errorSpy.mockRestore();
  });
});
