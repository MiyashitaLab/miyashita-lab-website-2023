import { Entry } from "contentful";

import { CardDefaultImg } from "@/lib/publicImage";
import { TypeNewsSkeleton } from "@/models/contentful";
import {
  NewsModel,
  PartialNewsModel,
  PresentationModel,
} from "@/models/models";
import { transformCMSImage } from "@/models/transformer/transformCMSImage";
import { transformPresentationModel } from "@/models/transformer/transformPresentation";

export const transformPartialNewsModel = (
  news: Entry<TypeNewsSkeleton, "WITHOUT_UNRESOLVABLE_LINKS", string>
): PartialNewsModel => {
  const { title, slug, date, thumbnail } = news.fields;

  const thumbnailAsset = thumbnail?.fields.file;
  return {
    title: title,
    slug: slug ?? title,
    dateStr: date,
    thumbnailImg: thumbnailAsset
      ? transformCMSImage(thumbnailAsset)
      : CardDefaultImg,
  };
};

export const transformNewsModel = (
  news: Entry<TypeNewsSkeleton, "WITHOUT_UNRESOLVABLE_LINKS", string>
): NewsModel => {
  const { content, papers, contentAfterPapers } = news.fields;
  return {
    ...transformPartialNewsModel(news),
    contentMd: content,
    contentAfterPapersMd: contentAfterPapers?.trim()
      ? contentAfterPapers
      : null,
    presentations: (papers ?? [])
      .map((paper) => (paper ? transformPresentationModel(paper) : null))
      .filter(
        (presentation): presentation is PresentationModel =>
          presentation !== null
      ),
  };
};
