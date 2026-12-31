/**
 * Splits a Japanese heading where a reader would expect a line to end: after
 * the kana that closes a phrase, and between joined katakana or Latin words.
 * Text without Japanese comes back whole.
 */
const boundary = new RegExp(
  [
    // Closing kana before a new word, but not inside compounds such as 取り組み.
    "(?<=[ぁ-ん])(?<!取り|組み|読み|引き)(?=[^ぁ-んー、。・）])",
    "(?<=[A-Za-z])(?=[ァ-ヶ])",
    "(?<=[ァ-ヶー])(?=[A-Za-z])",
    "(?<=エージェント)(?=[ァ-ヶ])",
  ].join("|"),
  "u",
);
export function phrases(text: string): string[] {
  return text.split(boundary);
}
