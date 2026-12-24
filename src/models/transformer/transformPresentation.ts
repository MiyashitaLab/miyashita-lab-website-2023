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
 * ニュース（学会参加報告）や研究セクションに紐付けた論文エントリを論文カード用のモデルに変換する
 * 表彰は論文エントリの「表彰」欄から取る
 *
 * 表示できるタイトルが無い場合はnullを返す
 */
export const transformPresentationModel = (
  paper: PaperEntry
): PresentationModel | null => {
  const { title, author, thumbnail, awards } = paper.fields;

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
  };
};

const isDefined = <T>(value: T | undefined): value is T => value !== undefined;
