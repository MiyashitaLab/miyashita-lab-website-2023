import { AssetFile, Entry } from "contentful";

import { CMSImageWithSize } from "@/components/feature/wrapImage";
import { CardDefaultImg } from "@/lib/publicImage";
import { ROUTES } from "@/lib/routes";
import { TypeConferencePresentationSkeleton } from "@/models/contentful";
import { PresentationModel } from "@/models/models";
import { transformCMSImage } from "@/models/transformer/transformCMSImage";

type PresentationEntry = Entry<
  TypeConferencePresentationSkeleton,
  "WITHOUT_UNRESOLVABLE_LINKS",
  string
>;

// 自サイトの絶対URLが入力された場合は内部リンクとして扱う
const OWN_SITE_URL = /^https?:\/\/(www\.)?miyashita\.com(?=\/|$)/;

/**
 * 学会発表エントリを論文カード用のモデルに変換する
 * 個別入力 > 紐付けた論文エントリ > デフォルト の順で値を採用する
 *
 * 表示できるタイトルが無い場合（論文が未公開でタイトルも未入力など）はnullを返す
 */
export const transformPresentationModel = (
  presentation: PresentationEntry
): PresentationModel | null => {
  const { paper, title, url, thumbnail, authors, presentationType, awards } =
    presentation.fields;

  const displayTitle = nonEmpty(title) ?? nonEmpty(paper?.fields.title);
  if (!displayTitle) return null;

  const inputUrl = nonEmpty(url);
  const href = inputUrl
    ? inputUrl.replace(OWN_SITE_URL, "") || "/"
    : paper
    ? ROUTES.RESEARCH_DETAIL(paper.sys.id)
    : null;

  // 研究ページと同じく著者エントリのfullNameをそのまま使う
  const paperAuthors = (paper?.fields.author ?? [])
    .filter(isDefined)
    .map((author) => author.fields.fullName);
  const inputAuthors = (authors ?? [])
    .flatMap((a) => a.split(/[,、，]/))
    .map(normalizeAuthorName)
    .filter(Boolean);

  return {
    title: displayTitle,
    href: href,
    isExternal: href !== null && /^https?:\/\//.test(href),
    thumbnailImg:
      safeImage(thumbnail?.fields.file) ??
      safeImage(paper?.fields.thumbnail?.fields.file) ??
      CardDefaultImg,
    authors: inputAuthors.length > 0 ? inputAuthors : paperAuthors,
    presentationType: nonEmpty(presentationType) ?? null,
    awards: (awards ?? []).map((a) => a.trim()).filter(Boolean),
  };
};

const isDefined = <T>(value: T | undefined): value is T => value !== undefined;

const CJK = "[\\p{Script=Han}\\p{Script=Hiragana}\\p{Script=Katakana}]";
const SPACE_BETWEEN_CJK = new RegExp(
  `(?<=${CJK})[\\s\\u3000]+(?=${CJK})`,
  "gu"
);

/**
 * 手入力の著者名を著者エントリのfullNameと同じ表記に揃える
 * 「宮下 芳明」→「宮下芳明」（日本語名は姓名の間に空白を入れない）
 * 「Tom Yeh」のような欧文名はそのまま
 */
export const normalizeAuthorName = (name: string): string =>
  name.trim().replace(SPACE_BETWEEN_CJK, "");

const nonEmpty = (value: string | undefined): string | undefined => {
  const trimmed = value?.trim();
  return trimmed ? trimmed : undefined;
};

// 画像以外のアセットが紐付いていても記事全体が404にならないようにする
const safeImage = (
  file: AssetFile | undefined
): CMSImageWithSize | undefined => {
  if (!file?.details?.image) return undefined;
  return transformCMSImage(file);
};
