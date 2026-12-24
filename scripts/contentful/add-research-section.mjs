/**
 * メンバーページの研究セクション用のContentfulスキーマを追加するスクリプト
 *
 * - コンテンツタイプ「研究セクション (researchSection)」を作成
 * - 「メンバー (member)」に「研究セクション (researchSections)」フィールドを追加
 *
 * 何度実行しても安全（既にあるものはスキップ）。
 * デフォルトはドライラン（変更内容を表示するだけ）で、--apply を付けたときだけ書き込む。
 *
 * 使い方:
 *   npm run contentful:add-research-section             # ドライラン
 *   npm run contentful:add-research-section -- --apply  # 実行
 *
 * 必要な環境変数（.env.local）:
 *   CONTENTFUL_SPACE_ID, CONTENTFUL_MANAGEMENT_TOKEN, (CONTENTFUL_ENVIRONMENT: 省略時 master)
 */
import contentfulManagement from "contentful-management";

const APPLY = process.argv.includes("--apply");
const SPACE_ID = process.env.CONTENTFUL_SPACE_ID;
const ENVIRONMENT_ID = process.env.CONTENTFUL_ENVIRONMENT ?? "master";
const MANAGEMENT_TOKEN = process.env.CONTENTFUL_MANAGEMENT_TOKEN;

const SECTION_TYPE_ID = "researchSection";
const MEMBER_TYPE_ID = "member";
const MEMBER_FIELD_ID = "researchSections";

const linkArray = (linkContentType) => ({
  type: "Link",
  linkType: "Entry",
  validations: [{ linkContentType: [linkContentType] }],
});

const sectionType = {
  name: "研究セクション",
  description: "メンバーページに載せる、見出しと論文カードのまとまり",
  displayField: "name",
  fields: [
    {
      id: "name",
      name: "管理用の名前",
      type: "Symbol",
      required: true,
      localized: false,
    },
    {
      id: "heading",
      name: "見出し",
      type: "Symbol",
      required: true,
      localized: false,
    },
    {
      id: "description",
      name: "説明文",
      type: "Text",
      required: false,
      localized: false,
    },
    {
      id: "papers",
      name: "論文",
      type: "Array",
      required: false,
      localized: false,
      items: linkArray("paper"),
    },
  ],
};

const sectionControls = {
  name: {
    widgetId: "singleLine",
    helpText:
      "サイトには表示されません。他の人のセクションと区別できる名前にしてください（例：宮下芳明_2025年）。",
  },
  heading: {
    widgetId: "singleLine",
    helpText: "ページに表示する見出し（例：2025年、国際会議、修士研究）。",
  },
  description: {
    widgetId: "markdown",
    helpText:
      "見出しと論文カードの間に表示する文章。Markdownで記述してください。空欄なら何も表示しません。",
  },
  papers: {
    widgetId: "entryCardsEditor",
    helpText:
      "載せる論文を選んでください。ドラッグで並べ替えられます。同じ論文を複数のセクションに載せても構いません。",
  },
};

const memberField = {
  id: MEMBER_FIELD_ID,
  name: "研究セクション",
  type: "Array",
  required: false,
  localized: false,
  items: linkArray(SECTION_TYPE_ID),
};

const memberControls = {
  [MEMBER_FIELD_ID]: {
    widgetId: "entryLinksEditor",
    helpText:
      "年別・国際/国内別など、好きな見出しで論文を紹介できます。上から順に表示され、ドラッグで並べ替えられます。空欄なら何も表示しません。",
  },
};

const log = (msg) => console.log(`${APPLY ? "[apply]" : "[dry-run]"} ${msg}`);

const isNotFound = (error) => error?.name === "NotFound";

const upsertControls = async (environment, contentTypeId, controls) => {
  const editorInterface = await environment.getEditorInterfaceForContentType(
    contentTypeId
  );
  editorInterface.controls ??= [];
  for (const [fieldId, { widgetId, helpText }] of Object.entries(controls)) {
    const current = editorInterface.controls.find((c) => c.fieldId === fieldId);
    const next = {
      fieldId,
      widgetId,
      widgetNamespace: "builtin",
      settings: { ...(current?.settings ?? {}), helpText },
    };
    if (current) Object.assign(current, next);
    else editorInterface.controls.push(next);
  }
  await editorInterface.update();
};

const addSectionType = async (environment) => {
  const existing = await environment
    .getContentType(SECTION_TYPE_ID)
    .catch((error) => {
      if (isNotFound(error)) return undefined;
      throw error;
    });
  if (existing) {
    log(`${SECTION_TYPE_ID} は既に存在するのでスキップ`);
    // 前回が作成と公開の間で止まっていた場合に備える
    if (APPLY && !existing.isPublished()) await existing.publish();
    return;
  }

  log(`コンテンツタイプ ${SECTION_TYPE_ID}（${sectionType.name}）を作成`);
  if (!APPLY) return;

  const created = await environment.createContentTypeWithId(
    SECTION_TYPE_ID,
    sectionType
  );
  await created.publish();
  await upsertControls(environment, SECTION_TYPE_ID, sectionControls);
  log("  -> 作成・公開しました");
};

const addMemberField = async (environment) => {
  const member = await environment.getContentType(MEMBER_TYPE_ID);
  if (member.fields.some((f) => f.id === MEMBER_FIELD_ID)) {
    log(`${MEMBER_TYPE_ID}.${MEMBER_FIELD_ID} は既に存在するのでスキップ`);
    return;
  }

  log(`${MEMBER_TYPE_ID} に ${MEMBER_FIELD_ID}（${memberField.name}）を追加`);
  if (!APPLY) return;

  const index = member.fields.findIndex((f) => f.id === "achievement");
  member.fields.splice(
    index === -1 ? member.fields.length : index,
    0,
    memberField
  );
  const updated = await member.update();
  await updated.publish();
  await upsertControls(environment, MEMBER_TYPE_ID, memberControls);
  log("  -> 追加・公開しました");
};

const main = async () => {
  if (!SPACE_ID || !MANAGEMENT_TOKEN) {
    throw new Error(
      "CONTENTFUL_SPACE_ID と CONTENTFUL_MANAGEMENT_TOKEN を設定してください"
    );
  }

  log(`space=${SPACE_ID} environment=${ENVIRONMENT_ID}`);

  const client = contentfulManagement.createClient({
    accessToken: MANAGEMENT_TOKEN,
  });
  const space = await client.getSpace(SPACE_ID);
  const environment = await space.getEnvironment(ENVIRONMENT_ID);

  // メンバーのフィールドが参照するので、先にコンテンツタイプを作る
  await addSectionType(environment);
  await addMemberField(environment);

  if (!APPLY) {
    log("ドライランでした。反映するには --apply を付けて実行してください");
  }
};

main().catch((error) => {
  console.error(error?.message ?? error);
  process.exit(1);
});
