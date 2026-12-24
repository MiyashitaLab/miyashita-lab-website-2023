import { describe, expect, test } from "vitest";

import { transformMemberModel } from "@/models/transformer/transformMember";

type MemberEntry = Parameters<typeof transformMemberModel>[0];

const member = (fields: Record<string, unknown>): MemberEntry =>
  ({
    sys: { id: "member1" },
    fields: {
      name: "宮下芳明",
      slug: "homei",
      role: "professor",
      institution: "明治大学",
      status: "enrolled",
      schoolYear: "auto",
      enrolledYear: 2000,
      graduatedYear: 2100,
      ...fields,
    },
  } as unknown as MemberEntry);

const section = (id: string, fields: Record<string, unknown>) => ({
  sys: { id },
  fields: { name: `管理用_${id}`, ...fields },
});

const paper = (id: string, title: string) => ({
  sys: { id },
  fields: { title, author: [{ fields: { fullName: "宮下芳明" } }] },
});

describe("メンバーの研究セクション", () => {
  test("未入力なら空配列", () => {
    expect(transformMemberModel(member({})).researchSections).toEqual([]);
  });

  test("セクションと論文を並び順のまま渡し、同じ論文を複数のセクションに載せられる", () => {
    const { researchSections } = transformMemberModel(
      member({
        researchSections: [
          section("s1", {
            heading: "国際会議",
            papers: [paper("b", "論文B"), paper("a", "論文A")],
          }),
          section("s2", {
            heading: "修士研究",
            description: "説明",
            papers: [paper("a", "論文A")],
          }),
        ],
      })
    );

    expect(
      researchSections.map((s) => [
        s.heading,
        s.descriptionMd,
        s.presentations.map((p) => p.href),
      ])
    ).toEqual([
      ["国際会議", null, ["/researches/b", "/researches/a"]],
      ["修士研究", "説明", ["/researches/a"]],
    ]);
  });

  test("未公開（解決できない）のセクションと論文、中身の無いセクションは除く", () => {
    const { researchSections } = transformMemberModel(
      member({
        researchSections: [
          undefined,
          section("empty", { heading: "空", description: " \n " }),
          section("unpublished", { heading: "未公開のみ", papers: [undefined] }),
          section("noHeading", { papers: [paper("a", "論文A")] }),
          section("textOnly", { heading: "説明だけ", description: "説明" }),
        ],
      })
    );

    expect(researchSections.map((s) => s.id)).toEqual(["textOnly"]);
  });
});
