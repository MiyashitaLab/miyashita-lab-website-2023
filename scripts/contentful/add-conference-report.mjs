/**
 * 学会参加報告用のContentfulスキーマを追加するスクリプト
 *
 * - 「ニュース (news)」に「発表論文 (papers)」「本文（発表論文の後） (contentAfterPapers)」フィールドを追加
 * - 「論文 (paper)」に「表彰 (awards)」フィールドを追加
 *
 * 何度実行しても安全（既にあるものはスキップ）。
 * デフォルトはドライラン（変更内容を表示するだけ）で、--apply を付けたときだけ書き込む。
 *
 * 使い方:
 *   npm run contentful:add-conference-report             # ドライラン
 *   npm run contentful:add-conference-report -- --apply  # 実行
 *
 * 必要な環境変数（.env.local）:
 *   CONTENTFUL_SPACE_ID, CONTENTFUL_MANAGEMENT_TOKEN, (CONTENTFUL_ENVIRONMENT: 省略時 master)
 */
import contentfulManagement from "contentful-management";

const APPLY = process.argv.includes("--apply");
const SPACE_ID = process.env.CONTENTFUL_SPACE_ID;
const ENVIRONMENT_ID = process.env.CONTENTFUL_ENVIRONMENT ?? "master";
const MANAGEMENT_TOKEN = process.env.CONTENTFUL_MANAGEMENT_TOKEN;

/**
 * 追加するフィールド
 * after: このフィールドの直後に追加する（無ければ末尾）
 */
const additions = [
  {
    contentTypeId: "news",
    after: "content",
    field: {
      id: "papers",
      name: "発表論文",
      type: "Array",
      required: false,
      localized: false,
      items: {
        type: "Link",
        linkType: "Entry",
        validations: [{ linkContentType: ["paper"] }],
      },
    },
    control: {
      widgetId: "entryCardsEditor",
      helpText:
        "学会参加報告の場合、発表した論文を選ぶと本文の後に論文カード（研究紹介）として並べて表示されます。表彰は論文の「表彰」欄に入力してください。",
    },
  },
  {
    contentTypeId: "news",
    after: "papers",
    field: {
      id: "contentAfterPapers",
      name: "本文（発表論文の後）",
      type: "Text",
      required: false,
      localized: false,
    },
    control: {
      widgetId: "markdown",
      helpText:
        "発表論文のカードの後に表示する本文（例：【各賞について】）。Markdownで記述してください。空欄なら何も表示しません。",
    },
  },
  {
    contentTypeId: "paper",
    after: "customMetaList",
    field: {
      id: "awards",
      name: "表彰",
      type: "Array",
      required: false,
      localized: false,
      items: { type: "Symbol", validations: [] },
    },
    control: {
      widgetId: "tagEditor",
      helpText:
        "受賞・認定の名前を入力（例：対話発表賞（一般）、レコメンデモ認定）。複数あればEnterで追加。学会参加報告の論文カードに金色のバッジで表示され、表彰数にも数えられます。",
    },
  },
];

const log = (msg) => console.log(`${APPLY ? "[apply]" : "[dry-run]"} ${msg}`);

const upsertControl = async (environment, contentTypeId, fieldId, control) => {
  const editorInterface = await environment.getEditorInterfaceForContentType(
    contentTypeId
  );
  const current = editorInterface.controls.find((c) => c.fieldId === fieldId);
  const next = {
    fieldId,
    widgetId: control.widgetId,
    widgetNamespace: "builtin",
    settings: { ...(current?.settings ?? {}), helpText: control.helpText },
  };
  if (current) Object.assign(current, next);
  else editorInterface.controls.push(next);
  await editorInterface.update();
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

  for (const { contentTypeId, after, field, control } of additions) {
    const contentType = await environment.getContentType(contentTypeId);
    if (contentType.fields.some((f) => f.id === field.id)) {
      log(`${contentTypeId}.${field.id} は既に存在するのでスキップ`);
      continue;
    }

    log(`${contentTypeId} に ${field.id}（${field.name}）を追加`);
    if (!APPLY) continue;

    const index = contentType.fields.findIndex((f) => f.id === after);
    contentType.fields.splice(
      index === -1 ? contentType.fields.length : index + 1,
      0,
      field
    );
    const updated = await contentType.update();
    await updated.publish();
    await upsertControl(environment, contentTypeId, field.id, control);
    log(`  -> 追加・公開しました`);
  }

  if (!APPLY) {
    log("ドライランでした。反映するには --apply を付けて実行してください");
  }
};

main().catch((error) => {
  console.error(error?.message ?? error);
  process.exit(1);
});
