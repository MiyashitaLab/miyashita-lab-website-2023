import { describe, expect, test } from "vitest";

import { transformNewsModel } from "@/models/transformer/transformNews";

type NewsEntry = Parameters<typeof transformNewsModel>[0];

const news = (fields: Record<string, unknown>): NewsEntry =>
  ({
    sys: { id: "news1" },
    fields: {
      title: "EC2026に参加しました",
      slug: "ec2026",
      date: "2026-09-01",
      content: "概要",
      ...fields,
    },
  } as unknown as NewsEntry);

const paper = (id: string, title: string) => ({
  sys: { id },
  fields: { title, author: [{ fields: { fullName: "宮下芳明" } }] },
});

describe("transformNewsModel()", () => {
  test("発表論文と本文（発表論文の後）が無いニュース", () => {
    const result = transformNewsModel(news({}));

    expect(result.contentMd).toBe("概要");
    expect(result.presentations).toEqual([]);
    expect(result.contentAfterPapersMd).toBeNull();
  });

  test("本文（発表論文の後）はそのまま渡し、空白だけならnull", () => {
    expect(
      transformNewsModel(news({ contentAfterPapers: "【各賞について】" }))
        .contentAfterPapersMd
    ).toBe("【各賞について】");
    expect(
      transformNewsModel(news({ contentAfterPapers: " \n " }))
        .contentAfterPapersMd
    ).toBeNull();
  });

  test("発表論文を並び順のままカードにし、未公開（解決できない）論文は除く", () => {
    const result = transformNewsModel(
      news({
        papers: [paper("a", "論文A"), undefined, paper("b", "論文B")],
      })
    );

    expect(result.presentations.map((p) => p.title)).toEqual([
      "論文A",
      "論文B",
    ]);
    expect(result.presentations.map((p) => p.href)).toEqual([
      "/researches/a",
      "/researches/b",
    ]);
  });
});
