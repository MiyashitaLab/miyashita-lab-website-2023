/**
 * 学会参加報告用のContentfulスキーマを追加するスクリプト
 *
 * - コンテンツタイプ「学会発表 (conferencePresentation)」を新規作成
 * - 「ニュース (news)」に「発表一覧 (presentations)」フィールドを追加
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

const PRESENTATION_ID = "conferencePresentation";

/** @type {import("contentful-management").CreateContentTypeProps} */
const presentationContentType = {
  name: "学会発表",
  description:
    "学会参加報告（ニュース）に論文カードとして表示する発表1件分。論文を紐付ければタイトル・著者・サムネイル・リンクは自動で表示されます。",
  // タイトルは任意入力なので、空でも一覧で区別できるよう管理用の名前を表示フィールドにする
  displayField: "internalName",
  fields: [
    {
      id: "internalName",
      name: "管理用の名前",
      type: "Symbol",
      required: true,
      localized: false,
    },
    {
      id: "paper",
      name: "論文",
      type: "Link",
      linkType: "Entry",
      required: false,
      localized: false,
      validations: [{ linkContentType: ["paper"] }],
    },
    {
      id: "awards",
      name: "表彰",
      type: "Array",
      required: false,
      localized: false,
      items: { type: "Symbol", validations: [] },
    },
    {
      id: "presentationType",
      name: "発表形式",
      type: "Symbol",
      required: false,
      localized: false,
    },
    {
      id: "title",
      name: "タイトル（上書き）",
      type: "Symbol",
      required: false,
      localized: false,
    },
    {
      id: "authors",
      name: "著者（上書き）",
      type: "Array",
      required: false,
      localized: false,
      items: { type: "Symbol", validations: [] },
    },
    {
      id: "thumbnail",
      name: "サムネイル画像（上書き）",
      type: "Link",
      linkType: "Asset",
      required: false,
      localized: false,
      validations: [{ linkMimetypeGroup: ["image"] }],
    },
    {
      id: "url",
      name: "リンクURL（上書き）",
      type: "Symbol",
      required: false,
      localized: false,
      validations: [
        {
          regexp: { pattern: "^https?://\\S+$" },
          message: "http:// または https:// から始まるURLを入力してください",
        },
      ],
    },
  ],
};

const presentationControls = {
  internalName: {
    widgetId: "singleLine",
    helpText:
      "Contentfulの一覧で見分けるための名前（サイトには表示されません）。例：EC2025 AromaSynth",
  },
  paper: {
    widgetId: "entryLinkEditor",
    helpText:
      "研究ページに登録済みの論文を選択してください（推奨）。タイトル・著者・サムネイル・リンクが自動で表示されます。",
  },
  awards: {
    widgetId: "tagEditor",
    helpText:
      "受賞・認定の名前を入力（例：対話発表賞（一般）、レコメンデモ認定）。複数あればEnterで追加。カードに金色のバッジで表示され、表彰数にも数えられます。",
  },
  presentationType: {
    widgetId: "singleLine",
    helpText: "例：登壇発表 / デモ発表 / ポスター発表 / Full Paper",
  },
  title: {
    widgetId: "singleLine",
    helpText:
      "論文が未登録の場合、または論文と異なるタイトルで表示したい場合のみ入力。空欄なら論文のタイトルを表示します。",
  },
  url: {
    widgetId: "urlEditor",
    helpText:
      "予稿PDFなど研究ページ以外にリンクしたい場合のみ入力。空欄なら紐付けた論文の研究ページにリンクします。",
  },
  thumbnail: {
    widgetId: "assetLinkEditor",
    helpText: "空欄なら論文のサムネイル画像を使用します。",
  },
  authors: {
    widgetId: "tagEditor",
    helpText:
      "論文が未登録の場合のみ入力（1人ずつEnterで追加）。研究ページと同じく「宮下芳明」のように姓名を続けて書きます（空白は自動で除去）。空欄なら論文の著者を表示します。",
  },
};

/** @type {import("contentful-management").ContentFields} */
const newsPresentationsField = {
  id: "presentations",
  name: "発表一覧",
  type: "Array",
  required: false,
  localized: false,
  items: {
    type: "Link",
    linkType: "Entry",
    validations: [{ linkContentType: [PRESENTATION_ID] }],
  },
};

const newsPresentationsControl = {
  widgetId: "entryCardsEditor",
  helpText:
    "学会参加報告の場合、発表を追加すると本文の後に論文カードとして並べて表示されます。「Add content」→「学会発表」で新規作成できます。",
};

const log = (msg) => console.log(`${APPLY ? "[apply]" : "[dry-run]"} ${msg}`);

const isNotFound = (error) =>
  error?.name === "NotFound" || error?.status === 404;

const upsertControls = async (environment, contentTypeId, controls) => {
  const editorInterface = await environment.getEditorInterfaceForContentType(
    contentTypeId
  );
  for (const [fieldId, { widgetId, helpText }] of Object.entries(controls)) {
    const control = editorInterface.controls.find((c) => c.fieldId === fieldId);
    const next = {
      fieldId,
      widgetId,
      widgetNamespace: "builtin",
      settings: { ...(control?.settings ?? {}), helpText },
    };
    if (control) Object.assign(control, next);
    else editorInterface.controls.push(next);
  }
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

  // 1. 学会発表コンテンツタイプ
  const existingPresentation = await environment
    .getContentType(PRESENTATION_ID)
    .catch((error) => {
      if (isNotFound(error)) return null;
      throw error;
    });

  if (existingPresentation) {
    log(`コンテンツタイプ ${PRESENTATION_ID} は既に存在するのでスキップ`);
  } else {
    log(
      `コンテンツタイプ ${PRESENTATION_ID}（${presentationContentType.name}）を作成: ` +
        presentationContentType.fields.map((f) => f.id).join(", ")
    );
    if (APPLY) {
      const created = await environment.createContentTypeWithId(
        PRESENTATION_ID,
        presentationContentType
      );
      await created.publish();
      await upsertControls(environment, PRESENTATION_ID, presentationControls);
      log(`  -> 作成・公開しました`);
    }
  }

  // 2. ニュースに発表一覧フィールドを追加
  const news = await environment.getContentType("news");
  if (news.fields.some((f) => f.id === newsPresentationsField.id)) {
    log(`news.${newsPresentationsField.id} は既に存在するのでスキップ`);
  } else {
    log(
      `news に ${newsPresentationsField.id}（${newsPresentationsField.name}）を追加`
    );
    if (APPLY) {
      news.fields.push(newsPresentationsField);
      const updated = await news.update();
      await updated.publish();
      await upsertControls(environment, "news", {
        [newsPresentationsField.id]: newsPresentationsControl,
      });
      log(`  -> 追加・公開しました`);
    }
  }

  if (!APPLY) {
    log("ドライランでした。反映するには --apply を付けて実行してください");
  }
};

main().catch((error) => {
  console.error(error?.message ?? error);
  process.exit(1);
});
