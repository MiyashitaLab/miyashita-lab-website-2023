import { describe, expect, test } from "vitest";

import { CardDefaultImg } from "@/lib/publicImage";
import { transformPresentationModel } from "@/models/transformer/transformPresentation";

type PresentationEntry = Parameters<typeof transformPresentationModel>[0];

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

const paperEntry = {
  sys: { id: "paper123" },
  fields: {
    title: "論文タイトル",
    author: [
      { fields: { fullName: "宮下 太郎" } },
      undefined, // 未公開の著者
      { fields: { fullName: "宮下 芳明" } },
    ],
    thumbnail: imageAsset("//images.ctfassets.net/space/paper.png"),
  },
};

const presentation = (fields: Record<string, unknown>): PresentationEntry =>
  ({ sys: { id: "presentation1" }, fields } as unknown as PresentationEntry);

describe("transformPresentationModel()", () => {
  test("論文だけ紐付けると、タイトル・著者・サムネイル・リンクを論文から取る", () => {
    const result = transformPresentationModel(
      presentation({ paper: paperEntry })
    );

    expect(result).toEqual({
      title: "論文タイトル",
      href: "/researches/paper123",
      isExternal: false,
      thumbnailImg: {
        src: "https://images.ctfassets.net/space/paper.png",
        width: 1200,
        height: 630,
      },
      authors: ["宮下 太郎", "宮下 芳明"],
      presentationType: null,
      awards: [],
    });
  });

  test("個別に入力した値は論文の値より優先される", () => {
    const result = transformPresentationModel(
      presentation({
        paper: paperEntry,
        title: " 発表用タイトル ",
        url: "https://example.com/demo.pdf",
        thumbnail: imageAsset("//images.ctfassets.net/space/override.png"),
        authors: ["著者A", " "],
        presentationType: "デモ発表",
        awards: ["対話発表賞", ""],
      })
    );

    expect(result).toMatchObject({
      title: "発表用タイトル",
      href: "https://example.com/demo.pdf",
      isExternal: true,
      thumbnailImg: { src: "https://images.ctfassets.net/space/override.png" },
      authors: ["著者A"],
      presentationType: "デモ発表",
      awards: ["対話発表賞"],
    });
  });

  test("自サイトのURLは内部リンクとして扱う", () => {
    const result = transformPresentationModel(
      presentation({
        title: "t",
        url: "https://www.miyashita.com/researches/abc",
      })
    );

    expect(result).toMatchObject({
      href: "/researches/abc",
      isExternal: false,
    });
  });

  test("論文もURLも無ければリンク無し・デフォルト画像", () => {
    const result = transformPresentationModel(presentation({ title: "t" }));

    expect(result).toMatchObject({
      href: null,
      isExternal: false,
      thumbnailImg: CardDefaultImg,
      authors: [],
    });
  });

  test("画像以外のアセットがサムネイルでも例外にせず論文のサムネイルを使う", () => {
    const result = transformPresentationModel(
      presentation({
        paper: paperEntry,
        thumbnail: { fields: { file: { url: "//x/a.pdf", details: {} } } },
      })
    );

    expect(result?.thumbnailImg.src).toBe(
      "https://images.ctfassets.net/space/paper.png"
    );
  });

  test("手入力の著者名は研究ページと同じ表記に揃える", () => {
    const result = transformPresentationModel(
      presentation({
        title: "t",
        authors: ["宮下 芳明", "湊　祥輝、吉本健義", " Tom Yeh "],
      })
    );

    expect(result?.authors).toEqual([
      "宮下芳明",
      "湊祥輝",
      "吉本健義",
      "Tom Yeh",
    ]);
  });

  test("論文タイトルの前後の空白は取り除く", () => {
    const result = transformPresentationModel(
      presentation({
        paper: {
          ...paperEntry,
          fields: { ...paperEntry.fields, title: " TaleShaper " },
        },
      })
    );

    expect(result?.title).toBe("TaleShaper");
  });

  test("表示できるタイトルが無ければnull（論文が未公開など）", () => {
    expect(transformPresentationModel(presentation({}))).toBeNull();
    expect(
      transformPresentationModel(presentation({ title: "  " }))
    ).toBeNull();
  });
});
