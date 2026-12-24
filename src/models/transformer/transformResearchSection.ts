import { Entry } from "contentful";

import { TypeResearchSectionSkeleton } from "@/models/contentful";
import { PresentationModel, ResearchSectionModel } from "@/models/models";
import { transformPresentationModel } from "@/models/transformer/transformPresentation";

/**
 * 研究セクションのエントリを表示用のモデルに変換する
 *
 * 見出しが無い場合や、表示する内容（説明文・論文）が何も無い場合はnullを返す
 */
export const transformResearchSectionModel = (
  section: Entry<
    TypeResearchSectionSkeleton,
    "WITHOUT_UNRESOLVABLE_LINKS",
    string
  >
): ResearchSectionModel | null => {
  const { heading, description, papers } = section.fields;

  const displayHeading = heading?.trim();
  if (!displayHeading) return null;

  const descriptionMd = description?.trim() ? description : null;
  const presentations = (papers ?? [])
    .map((paper) => (paper ? transformPresentationModel(paper) : null))
    .filter(
      (presentation): presentation is PresentationModel => presentation !== null
    );

  if (descriptionMd === null && presentations.length === 0) return null;

  return {
    id: section.sys.id,
    heading: displayHeading,
    descriptionMd,
    presentations,
  };
};
