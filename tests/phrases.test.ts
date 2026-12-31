import { describe, expect, it } from "vitest";
import { phrases } from "@/lib/phrases";

describe("phrases", () => {
  it.each([
    [
      "改善したい業務から、始めましょう。",
      ["改善したい", "業務から、始めましょう。"],
    ],
    [
      "LLM・SLMの事前学習とファインチューニング",
      ["LLM・SLMの", "事前学習と", "ファインチューニング"],
    ],
    ["カスタムAIアプリケーション", ["カスタム", "AI", "アプリケーション"]],
    [
      "これまでの取り組みを教えてください",
      ["これまでの", "取り組みを", "教えてください"],
    ],
    [
      "Security is part of the system design.",
      ["Security is part of the system design."],
    ],
  ])("splits %s", (text, expected) => {
    expect(phrases(text)).toEqual(expected);
  });
});
