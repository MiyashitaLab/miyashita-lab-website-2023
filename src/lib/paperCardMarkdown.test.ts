import { describe, expect, test } from "vitest";

import { extractPaperIds, splitPaperCards } from "@/lib/paperCardMarkdown";
import { PresentationModel } from "@/models/models";

const paper = (title: string): PresentationModel => ({
  title,
  href: "",
  thumbnailImg: { src: "", width: 1, height: 1 },
  authors: [],
  awards: [],
});

const papers = { a1: paper("A"), b2: paper("B"), c3: paper("C") };

/** 論文のまとまりはタイトルの配列、文章はそのままの文字列にする */
const split = (markdown: string) =>
  splitPaperCards(markdown, papers).map((block) =>
    block.type === "papers"
      ? block.presentations.map((p) => p.title)
      : block.markdown.trim()
  );

describe("splitPaperCards()", () => {
  test("見出しごとに、続けて書いた論文URLを1つのまとまりにする", () => {
    expect(
      split(
        [
          "## 国際会議",
          "https://www.miyashita.com/researches/b2",
          "",
          "https://miyashita.com/researches/a1",
          "## 国内会議",
          "https://miyashita.com/researches/c3",
          "おわり",
        ].join("\r\n")
      )
    ).toEqual(["## 国際会議", ["B", "A"], "## 国内会議", ["C"], "おわり"]);
  });

  test.each([
    "/researches/a1",
    "- https://miyashita.com/researches/a1",
    "<https://miyashita.com/researches/a1>",
    "https://miyashita.com/researches/a1/?x=1#top  ",
  ])("カードになる書き方: %s", (line) => {
    expect(split(line)).toEqual([["A"]]);
  });

  test.each([
    "[論文A](https://miyashita.com/researches/a1)",
    "- 論文A https://miyashita.com/researches/a1",
    "https://example.com/researches/a1",
    "https://miyashita.com/researches/a1/assets/a.pdf",
    "https://miyashita.com/researches/notfound",
    "```\nhttps://miyashita.com/researches/a1\n```",
  ])("カードにせず元のまま残す: %s", (markdown) => {
    expect(split(markdown)).toEqual([markdown]);
  });

  test("コードブロックが閉じた後のURLはカードにする", () => {
    expect(split("```\ncode\n```\n/researches/a1")).toEqual([
      "```\ncode\n```",
      ["A"],
    ]);
  });

  test("空なら何も返さない", () => {
    expect(split("")).toEqual([]);
  });
});

describe("extractPaperIds()", () => {
  test("カードにする論文のIDを重複なく返す", () => {
    expect(
      extractPaperIds(
        "/researches/a1\n/researches/b2\n/researches/a1\n[C](/researches/c3)"
      )
    ).toEqual(["a1", "b2"]);
  });
});
