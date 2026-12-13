import { describe, expect, it } from "vite-plus/test";

import { ENRICHED_INLINE_FILE_LINK_REGEX } from "./enrichedLinkPresentation";
import { markdownForNativeRendering, withLocalSvgPreviews } from "./markdownDocument";
const render = (markdown: string) =>
  markdownForNativeRendering(markdown, ENRICHED_INLINE_FILE_LINK_REGEX);

describe("bare URLs next to CJK text", () => {
  it.each([
    [
      "参考链接：https://github.com/pingdotgg/t3code",
      "参考链接：<https://github.com/pingdotgg/t3code>",
    ],
    [
      "详见 https://github.com/pingdotgg/t3code，这里有说明",
      "详见 <https://github.com/pingdotgg/t3code>，这里有说明",
    ],
  ])("are wrapped for the native renderer: %s", (markdown, expected) => {
    expect(render(markdown)).toBe(expected);
  });

  it.each(["Control: see https://github.com/pingdotgg/t3code here", "参考：<https://example.com>"])(
    "are left alone when md4c already decides them: %s",
    (markdown) => {
      expect(render(markdown)).toBe(markdown);
    },
  );
});

describe("local SVG artwork in chat", () => {
  const a = "[Icon](/Users/a/My%20Logos/icon.svg)";
  const b = "[Logo](/Users/a/logo.SVG)";
  it("expands standalone and table links while preserving originals", () => {
    const result = withLocalSvgPreviews("| Icon | Logo |\n|---|---|\n|" + a + "|" + b + "|");
    expect(result.match(/!\[\]/g)).toHaveLength(2);
    expect(result).toContain(a);
    expect(result).toContain(b);
    expect(withLocalSvgPreviews(result)).toBe(result);
    expect(withLocalSvgPreviews("**" + a + "**")).toContain("![]");
  });
  it.each([
    "!" + a,
    "!" + a + "\n\n" + a,
    "[External](https://example.com/a.svg)",
    "[line](/a.svg:2)",
    "~~~\n" + a + "\n~~~",
    "|Icon|Size|\n|---|---|\n|" + a + "|12|",
  ])("preserves %s", (s) => expect(withLocalSvgPreviews(s)).toBe(s));
});
