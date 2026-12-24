import { client } from "@/lib/cms/contentfulClient";
import { fetchAllEntries } from "@/lib/cms/fetchAllEntries";
import {
  TypeMemberSkeleton,
  TypeResearchSectionSkeleton,
} from "@/models/contentful";
import { MemberModel, PartialMemberModel } from "@/models/models";
import {
  transformMemberModel,
  transformPartialMemberModal,
} from "@/models/transformer/transformMember";

export const fetchPartialMemberList = async (): Promise<
  PartialMemberModel[]
> => {
  const members = await fetchAllEntries<TypeMemberSkeleton>({
    content_type: "member",
    select: [
      "fields.name",
      "fields.slug",
      "fields.thumbnail",
      "fields.role",
      "fields.schoolYear",
      "fields.graduatedYear",
      "fields.enrolledYear",
      "fields.status",
    ],
  });

  return members.map(transformPartialMemberModal);
};

export const fetchMemberSlugByAuthor = async (
  authorId: string
): Promise<string> => {
  const member = await client.getEntries<TypeMemberSkeleton>({
    content_type: "member",
    select: ["fields.slug", "fields.author"],
    "fields.author.sys.id": authorId,
  });

  const memberEntry = member.items[0];
  if (memberEntry === undefined || memberEntry.fields.slug === undefined) {
    throw new Error("Member not found");
  }

  return memberEntry.fields.slug;
};

export const fetchMember = async (slug: string): Promise<MemberModel> => {
  const member =
    await client.withoutUnresolvableLinks.getEntries<TypeMemberSkeleton>({
      content_type: "member",
      "fields.slug": slug,
      // member -> 研究セクション -> 論文 -> 著者・サムネイル まで解決する
      include: 3,
    });

  const memberEntry = member.items[0];
  if (memberEntry === undefined) {
    throw new Error("Member not found");
  }

  return transformMemberModel(member.items[0]);
};

/**
 * 指定した研究セクションを載せているメンバーのslug一覧
 */
export const fetchMemberSlugsByResearchSection = async (
  sectionId: string
): Promise<string[]> => {
  //https://github.com/contentful/contentful.js/blob/master/TYPESCRIPT.md#limitation
  //referenceによるクエリは型が効かないので注意
  const queryParam = { links_to_entry: sectionId };

  const members = await fetchAllEntries<TypeMemberSkeleton>({
    content_type: "member",
    select: ["fields.slug"],
    ...queryParam,
  });

  return members.map((member) => member.fields.slug);
};

/**
 * 指定した論文を研究セクションに載せているメンバーのslug一覧
 */
export const fetchMemberSlugsByPaper = async (
  paperId: string
): Promise<string[]> => {
  const queryParam = { links_to_entry: paperId };

  const sections = await fetchAllEntries<TypeResearchSectionSkeleton>({
    content_type: "researchSection",
    select: ["sys.id"],
    ...queryParam,
  });

  const slugs = await Promise.all(
    sections.map((section) => fetchMemberSlugsByResearchSection(section.sys.id))
  );

  return Array.from(new Set(slugs.flat()));
};
