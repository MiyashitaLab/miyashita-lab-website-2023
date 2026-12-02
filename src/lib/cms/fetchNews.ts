import { client } from "@/lib/cms/contentfulClient";
import { fetchAllEntries } from "@/lib/cms/fetchAllEntries";
import { TypeNewsSkeleton } from "@/models/contentful";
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
      // news -> 発表論文 -> 著者・サムネイル まで解決する
      include: 2,
    });

  const newsEntry = news.items[0];
  if (newsEntry === undefined) {
    throw new Error("News not found");
  }

  return transformNewsModel(news.items[0]);
};

/**
 * 指定した論文を発表論文として載せているニュース（学会参加報告）のslug一覧
 */
export const fetchNewsSlugsByPaper = async (
  paperId: string
): Promise<string[]> => {
  //https://github.com/contentful/contentful.js/blob/master/TYPESCRIPT.md#limitation
  //referenceによるクエリは型が効かないので注意
  const queryParam = { links_to_entry: paperId };

  const newsList = await fetchAllEntries<TypeNewsSkeleton>({
    content_type: "news",
    select: ["fields.slug"],
    ...queryParam,
  });

  return newsList.map((news) => news.fields.slug);
};
