import { client } from "@/lib/cms/contentfulClient";
import { fetchAllEntries } from "@/lib/cms/fetchAllEntries";
import {
  TypeConferencePresentationSkeleton,
  TypeNewsSkeleton,
} from "@/models/contentful";
import { NewsModel, PartialNewsModel } from "@/models/models";
import {
  transformNewsModel,
  transformPartialNewsModel,
} from "@/models/transformer/transformNews";

export const fetchLatestPartialNews = async (
  entryNum: number
): Promise<PartialNewsModel[]> => {
  const newsList =
    await client.withoutUnresolvableLinks.getEntries<TypeNewsSkeleton>({
      content_type: "news",
      select: [
        "fields.title",
        "fields.slug",
        "fields.date",
        "fields.thumbnail",
      ],
      order: ["-fields.date"],
      limit: entryNum,
    });
  return newsList.items.map((news) => transformPartialNewsModel(news));
};

export const fetchPartialNewsList = async (): Promise<PartialNewsModel[]> => {
  const newsList = await fetchAllEntries<TypeNewsSkeleton>({
    content_type: "news",
    select: ["fields.title", "fields.slug", "fields.date", "fields.thumbnail"],
    order: ["-fields.date"],
  });

  return newsList.map((news) => transformPartialNewsModel(news));
};

export const fetchNews = async (slug: string): Promise<NewsModel> => {
  const news =
    await client.withoutUnresolvableLinks.getEntries<TypeNewsSkeleton>({
      content_type: "news",
      "fields.slug": slug,
      // news -> 学会発表 -> 論文 -> 著者・サムネイル まで解決する
      include: 3,
    });

  const newsEntry = news.items[0];
  if (newsEntry === undefined) {
    throw new Error("News not found");
  }

  return transformNewsModel(news.items[0]);
};

/**
 * 指定した学会発表エントリを掲載しているニュースのslug一覧
 */
export const fetchNewsSlugsByPresentation = async (
  presentationId: string
): Promise<string[]> => {
  //https://github.com/contentful/contentful.js/blob/master/TYPESCRIPT.md#limitation
  //referenceによるクエリは型が効かないので注意
  const queryParam = { links_to_entry: presentationId };

  const newsList = await fetchAllEntries<TypeNewsSkeleton>({
    content_type: "news",
    select: ["fields.slug"],
    ...queryParam,
  });

  return newsList.map((news) => news.fields.slug);
};

/**
 * 指定した論文を学会発表として紹介しているニュースのslug一覧
 */
export const fetchNewsSlugsByPaper = async (
  paperId: string
): Promise<string[]> => {
  const queryParam = { links_to_entry: paperId };

  const presentations =
    await fetchAllEntries<TypeConferencePresentationSkeleton>({
      content_type: "conferencePresentation",
      select: ["sys.id"],
      ...queryParam,
    });

  const slugs = await Promise.all(
    presentations.map((presentation) =>
      fetchNewsSlugsByPresentation(presentation.sys.id)
    )
  );
  return Array.from(new Set(slugs.flat()));
};
