import { describe, expect, test } from "vitest";

import { CardDefaultImg } from "@/lib/publicImage";
import { transformPresentationModel } from "@/models/transformer/transformPresentation";

type PaperEntry = Parameters<typeof transformPresentationModel>[0];

const imageAsset = (url: string) => ({
  fields: {
    file: {
      url: url,
      details: { size: 1, image: { width: 1200, height: 630 } },
      fileName: "a.png",
      contentType: "image/png",
    },
  },
});

const paper = (fields: Record<string, unknown>): PaperEntry =>
  ({
    sys: { id: "paper123" },
    fields: {
      title: "論文タイトル",
      author: [
        { fields: { fullName: "宮下太郎" } },
        undefined, // 未公開の著者
        { fields: { fullName: "宮下芳明" } },
      ],
      thumbnail: imageAsset("//images.ctfassets.net/space/paper.png"),
      ...fields,
    },
  } as unknown as PaperEntry);

describe("transformPresentationModel()", () => {
  test("論文エントリからカードの値を作る", () => {
    const result = transformPresentationModel(
      paper({
        awards: ["対話発表賞（一般）"],
        journalTitle: "情報処理学会論文誌",
        publicationDate: "2025-10-15",
      })
    );

    expect(result).toEqual({
      title: "論文タイトル",
      href: "/researches/paper123",
      thumbnailImg: {
        src: "https://images.ctfassets.net/space/paper.png",
        width: 1200,
        height: 630,
      },
      authors: ["宮下太郎", "宮下芳明"],
      awards: ["対話発表賞（一般）"],
      venue: "情報処理学会論文誌, 2025",
    });
  });

  test.each([
    ["EC2025論文集", "2025-08-18", "EC2025論文集"],
    ["UIST Adjunct ’26", "2026-11-02", "UIST Adjunct ’26"],
    ["CHI '26", "2026-04-13", "CHI '26"],
    [" PACMHCI ", "2026-11-20", "PACMHCI, 2026"],
    ["PACMHCI", undefined, "PACMHCI"],
    ["  ", "2026-11-20", null],
    [undefined, "2026-11-20", null],
  ])(
    "発表情報: 年が名前に無いときだけ添える (%s, %s)",
    (journalTitle, publicationDate, expected) => {
      expect(
        transformPresentationModel(paper({ journalTitle, publicationDate }))
          ?.venue
      ).toBe(expected);
    }
  );

  test("表彰が未入力なら空配列", () => {
    expect(transformPresentationModel(paper({}))?.awards).toEqual([]);
  });

  test("表彰の前後の空白と空欄は取り除く", () => {
    const result = transformPresentationModel(
      paper({ awards: [" 対話発表賞 ", "", "  ", "レコメンデモ認定"] })
    );

    expect(result?.awards).toEqual(["対話発表賞", "レコメンデモ認定"]);
  });

  test("サムネイルが無ければデフォルト画像", () => {
    const result = transformPresentationModel(paper({ thumbnail: undefined }));

    expect(result?.thumbnailImg).toEqual(CardDefaultImg);
  });

  test("サムネイルが画像でなければデフォルト画像", () => {
    const result = transformPresentationModel(
      paper({
        thumbnail: { fields: { file: { url: "//x/a.pdf", details: {} } } },
      })
    );

    expect(result?.thumbnailImg).toEqual(CardDefaultImg);
  });

  test("タイトルの前後の空白は取り除く", () => {
    const result = transformPresentationModel(paper({ title: " TaleShaper " }));

    expect(result?.title).toBe("TaleShaper");
  });

  test("表示できるタイトルが無ければnull", () => {
    expect(transformPresentationModel(paper({ title: undefined }))).toBeNull();
    expect(transformPresentationModel(paper({ title: "  " }))).toBeNull();
  });
});
