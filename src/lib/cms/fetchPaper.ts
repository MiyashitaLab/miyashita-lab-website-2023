import { client } from "@/lib/cms/contentfulClient";
import { fetchAllEntries } from "@/lib/cms/fetchAllEntries";
import { TypePaperSkeleton } from "@/models/contentful";
import {
  PaperModel,
  PartialPaperModel,
  PresentationModel,
} from "@/models/models";
import {
  transformPaperModel,
  transformPartialPaperModel,
} from "@/models/transformer/transformPaper";
import { transformPresentationModel } from "@/models/transformer/transformPresentation";

export const fetchLatestPartialPaperList = async (
  entryNum: number
): Promise<PartialPaperModel[]> => {
  const papers =
    await client.withoutUnresolvableLinks.getEntries<TypePaperSkeleton>({
      content_type: "paper",
      select: [
        "sys.id",
        "fields.title",
        "fields.abstract",
        "fields.publicationDate",
        "fields.language",
        "fields.author",
        "fields.type",
        "fields.journalTitle",
        "fields.keyword",
        "fields.thumbnail",
      ],
      order: ["-fields.publicationDate"],
      limit: entryNum,
    });

  return papers.items.map((paper) => transformPartialPaperModel(paper));
};

export const fetchPartialPaperList = async (): Promise<PartialPaperModel[]> => {
  const papers = await fetchAllEntries<TypePaperSkeleton>({
    content_type: "paper",
    select: [
      "sys.id",
      "fields.title",
      "fields.abstract",
      "fields.publicationDate",
      "fields.language",
      "fields.author",
      "fields.type",
      "fields.journalTitle",
      "fields.keyword",
      "fields.thumbnail",
    ],
    order: ["-fields.publicationDate"],
  });

  return papers.map((paper) => transformPartialPaperModel(paper));
};

export const fetchPaperIdListByAuthor = async (
  authorId: string
): Promise<string[]> => {
  //https://github.com/contentful/contentful.js/blob/master/TYPESCRIPT.md#limitation
  //referenceするfieldでのクエリは型が効かないので注意
  const queryParam = { "fields.author.sys.id": authorId };

  const papers = await fetchAllEntries<TypePaperSkeleton>({
    content_type: "paper",
    select: ["fields.author", "sys.id"],
    ...queryParam,
  });

  return papers.map((paper) => paper.sys.id);
};

export const fetchPaperIdListByCopyright = async (
  copyrightId: string
): Promise<string[]> => {
  const queryParam = { "fields.copyright.sys.id": copyrightId };
  const papers = await fetchAllEntries<TypePaperSkeleton>({
    content_type: "paper",
    select: ["sys.id"],
    ...queryParam,
  });

  return papers.map((paper) => paper.sys.id);
};

export const fetchPaper = async (id: string): Promise<PaperModel> => {
  const paperEntry =
    await client.withoutUnresolvableLinks.getEntry<TypePaperSkeleton>(id, {});

  if (paperEntry === undefined) {
    throw new Error("Paper not found");
  }

  return transformPaperModel(paperEntry);
};

/**
 * 指定したIDの論文を論文カード用に取得し、論文ID → カードの対応を返す
 * 存在しない（未公開の）論文は含まれない
 */
export const fetchPresentationMap = async (
  paperIds: string[]
): Promise<Record<string, PresentationModel>> => {
  if (paperIds.length === 0) return {};

  const papers = await fetchAllEntries<TypePaperSkeleton>({
    content_type: "paper",
    "sys.id[in]": paperIds,
  });

  const map: Record<string, PresentationModel> = {};
  papers.forEach((paper) => {
    const presentation = transformPresentationModel(paper);
    if (presentation) map[paper.sys.id] = presentation;
  });

  return map;
};
