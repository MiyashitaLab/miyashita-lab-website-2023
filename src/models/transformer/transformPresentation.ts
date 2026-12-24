import { Entry } from "contentful";

import { CardDefaultImg } from "@/lib/publicImage";
import { ROUTES } from "@/lib/routes";
import { TypePaperSkeleton } from "@/models/contentful";
import { PresentationModel } from "@/models/models";
import { transformCMSImage } from "@/models/transformer/transformCMSImage";

type PaperEntry = Entry<
  TypePaperSkeleton,
  "WITHOUT_UNRESOLVABLE_LINKS",
  string
>;

/**
 * ニュース（学会参加報告）に紐付けた論文エントリを論文カード用のモデルに変換する
 * 表彰は論文エントリの「表彰」欄から取る
 *
 * 表示できるタイトルが無い場合はnullを返す
 */
export const transformPresentationModel = (
  paper: PaperEntry
): PresentationModel | null => {
  const { title, author, thumbnail, awards, journalTitle, publicationDate } =
    paper.fields;

  const displayTitle = title?.trim();
  if (!displayTitle) return null;

  // 画像以外のアセットがサムネイルに設定されていても記事全体が404にならないようにする
  const thumbnailFile = thumbnail?.fields.file;

  return {
    title: displayTitle,
    href: ROUTES.RESEARCH_DETAIL(paper.sys.id),
    thumbnailImg: thumbnailFile?.details?.image
      ? transformCMSImage(thumbnailFile)
      : CardDefaultImg,
    // 研究ページと同じく著者エントリのfullNameをそのまま使う
    authors: (author ?? [])
      .filter(isDefined)
      .map((paperAuthor) => paperAuthor.fields.fullName),
    awards: (awards ?? []).map((award) => award.trim()).filter(Boolean),
    venue: formatVenue(journalTitle, publicationDate),
  };
};

/**
 * 学会名・論文誌名に発表年を添える
 * 名前に年が入っている場合（WISS2025、UIST '25 など）は重複するので添えない
 */
const formatVenue = (
  journalTitle: string | undefined,
  publicationDate: string | undefined
): string | null => {
  const name = journalTitle?.trim();
  if (!name) return null;

  const year = publicationDate?.slice(0, 4);
  if (!year) return name;

  const includesYear =
    name.includes(year) ||
    ["'", "’", "‘"].some((quote) => name.includes(quote + year.slice(2)));
  return includesYear ? name : `${name}, ${year}`;
};

const isDefined = <T>(value: T | undefined): value is T => value !== undefined;
