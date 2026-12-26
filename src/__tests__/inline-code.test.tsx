import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { renderInlineCode, stripInlineCode } from "@/utils/inline-code";

describe("inline-code utilities", () => {
  it("strips backticks while preserving inner text", () => {
    expect(stripInlineCode("Built with `React` and `Next.js`.")).toBe(
      "Built with React and Next.js.",
    );
  });

  it("renders inline code segments as <code> elements", () => {
    const { container } = render(
      <p>{renderInlineCode("Uses `TypeScript` for safety.")}</p>,
    );
    const code = container.querySelector("code");
    expect(code).not.toBeNull();
    expect(code?.textContent).toBe("TypeScript");
    expect(container.textContent).toBe("Uses TypeScript for safety.");
  });
});
