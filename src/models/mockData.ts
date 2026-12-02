import { Faker } from "@faker-js/faker";

import { CMSImageWithSize } from "@/components/feature/wrapImage";
import {
  AuthorModel,
  MemberModel,
  NewsModel,
  PaperModel,
  PresentationModel,
  ProjectModel,
} from "@/models/models";
import { paperTypeMap } from "@/models/transformer/transformPaper";

export const imageMock = (faker: Faker): CMSImageWithSize => {
  const { width, height } = faker.helpers.arrayElement([
    { width: 800, height: 800 },
    { width: 1200, height: 630 },
    { width: 1200, height: 800 },
    { width: 800, height: 450 },
  ]);

  return {
    src: faker.image.urlPicsumPhotos({ width, height }),
    width: width,
    height: height,
  };
};

export const authorModelMock = (faker: Faker): AuthorModel => {
  const firstNameEn = faker.person.firstName();
  const lastNameEn = faker.person.lastName();
  const firstNameJa = `ja-${firstNameEn}`;
  const lastNameJa = `ja-${lastNameEn}`;
  return {
    id: faker.string.uuid(),
    fullName: `${lastNameEn} ${firstNameEn}`,
    familyName: {
      ja: lastNameJa,
      en: lastNameEn,
    },
    givenName: {
      ja: firstNameJa,
      en: firstNameEn,
    },
  };
};

export const memberModelMock = (faker: Faker): MemberModel => {
  const roleWithOrder = faker.helpers.arrayElement([
    { role: "教員", order: 0 },
    { role: "M1", order: 1 },
    { role: "B3", order: 2 },
    { role: "2022年度学部卒業", order: 3 },
  ]);

  return {
    slug: faker.lorem.slug(),
    name: faker.person.fullName(),
    thumbnailImg: {
      src: faker.image.urlPicsumPhotos({
        width: 400,
        height: 400,
      }),
      width: 400,
      height: 400,
    },
    displayRole: roleWithOrder.role,
    roleSortOrder: roleWithOrder.order,
    active: true,
    author: authorModelMock(faker),
    contentMd: faker.lorem.paragraphs(),
    achievementMd: faker.lorem.paragraphs(),
    institution: "明治大学 総合数理学部 先端メディアサイエンス学科",
  };
};

export const newsModelMock = (faker: Faker): NewsModel => {
  return {
    slug: faker.lorem.slug(),
    title: faker.lorem.sentence(),
    dateStr: faker.date.recent().toISOString(),
    thumbnailImg: imageMock(faker),
    contentMd: faker.lorem.paragraphs(),
    presentations: [],
  };
};

/**
 * story用の学会発表ダミーデータ（WISS参加報告をイメージ）
 */
export const conferencePresentationsMock: PresentationModel[] = [
  {
    title:
      "OpticDesigner：多様な光学レンズ効果をカスタマイズ可能な3Dプリントレンズフィルターデザインシステム",
    href: "#",
    isExternal: false,
    thumbnailImg: { src: "./story/1280x720.png", width: 1280, height: 720 },
    authors: ["宮下太郎", "宮下芳明"],
    presentationType: "デモ発表",
    awards: ["対話発表賞（一般）"],
  },
  {
    title: "食感デザインのための物性・感性を目的とした物質配合の設計支援",
    href: "#",
    isExternal: false,
    thumbnailImg: { src: "./story/960x540.png", width: 960, height: 540 },
    authors: ["明治花子", "中野次郎", "宮下芳明"],
    presentationType: "デモ発表",
    awards: ["対話発表賞（一般）"],
  },
  {
    title: "ひとさじで多様な味をつくる知育菓子キットの粉体設計",
    href: "https://example.com/proceedings/2-B01.pdf",
    isExternal: true,
    thumbnailImg: { src: "./story/400x400.png", width: 400, height: 400 },
    authors: ["総合数理", "宮下芳明"],
    presentationType: "ポスター発表",
    awards: ["対話発表賞（一般）"],
  },
  {
    title:
      "VR環境におけるレイキャストによるオブジェクトの選択成功率推定ツールの提案",
    href: "#",
    isExternal: false,
    thumbnailImg: { src: "./story/1200x630.png", width: 1200, height: 630 },
    authors: ["先端メディア", "宮下芳明"],
    presentationType: "登壇発表",
    awards: [],
  },
  {
    title: "選好ベイズ最適化を用いた一対比較UIによる味生成パラメータの探索",
    href: "#",
    isExternal: false,
    thumbnailImg: { src: "./story/1280x960.png", width: 1280, height: 960 },
    authors: ["中野三郎", "宮下芳明"],
    presentationType: "登壇発表",
    awards: [],
  },
  {
    title:
      "VL-SensorIDE: VLM を用いた仮想センサIDE によるインタラクション設計の対象拡張と容易化",
    href: null,
    isExternal: false,
    thumbnailImg: { src: "./card-default.png", width: 1200, height: 630 },
    authors: ["宮下芳明"],
    presentationType: null,
    awards: [],
  },
];

const ctfImage = (path: string, width: number, height: number) => ({
  src: `https://images.ctfassets.net/jb98px4a3r2v/${path}`,
  width,
  height,
});

/**
 * EC2024参加報告（https://www.miyashita.com/news/ec2024）の実データ
 * 各論文エントリを紐付けたときに自動で表示される値（タイトル・著者・サムネイル・リンク）+ 受賞
 */
export const ec2024PresentationsMock: PresentationModel[] = [
  {
    title: "激励くん: 継続意欲を向上させる激励文の生成システム",
    href: "/researches/5WWJiNvXPIOFKZsH4pHny3",
    isExternal: false,
    thumbnailImg: ctfImage(
      "4QaNirdEMVOKXE3jnKYnZn/01778bda54edaa932fd96ca2d9eb9c1a/__EC2024.png",
      1910,
      1000
    ),
    authors: ["金井優奈", "宮下芳明"],
    presentationType: null,
    awards: [],
  },
  {
    title:
      "Virtual Oil Generator: 多様な油を脂質ゼロで生成する装置実現に向けて",
    href: "/researches/2vweeiFHMcfJllDwFgtx4E",
    isExternal: false,
    thumbnailImg: ctfImage(
      "XXBbpiBmxJod6c5jKtI1o/ce3101ef6e12c710dc7ff5e2fe64e1b1/VOGEC2024.png",
      1910,
      1000
    ),
    authors: ["小平乙寧", "宮下芳明"],
    presentationType: null,
    awards: ["対話発表賞"],
  },
  {
    title: "BCIにおける刺激開始・停止時のSSVEP誘発応答の時間解析",
    href: "/researches/6Qmq7aOL8Ylp9w0LzFibCU",
    isExternal: false,
    thumbnailImg: ctfImage(
      "1xBNN7xFd5RNdHO3mWbYzw/ea172b6134cba99b6726acaf5e1f1aeb/__EC2024.png",
      1910,
      1000
    ),
    authors: ["神田愛依", "宮下芳明"],
    presentationType: null,
    awards: [],
  },
  {
    title:
      "Virtual Cream Generator :多様なクリームを脂質・糖類ゼロで生成する装置に向けて",
    href: "/researches/dN00ym0cpP0VOUbMbj20l",
    isExternal: false,
    thumbnailImg: ctfImage(
      "3XLQScRFWVvf8faCGyfp5w/179c68202db8c618cc41e07c0583da40/VCG___mystcom_.png",
      4000,
      2094
    ),
    authors: ["宮下芳明", "千田知佳", "奥野達也"],
    presentationType: null,
    awards: ["対話発表賞"],
  },
  {
    title: "TaleShaper:複数のエンベロープで形作るストーリー創作システム",
    href: "/researches/28bqVQN9T0I6h1BV79FZEQ",
    isExternal: false,
    thumbnailImg: ctfImage(
      "2HpL2XidVTew3s9sROHk8M/ef6866899c267eb163075fd73ef335df/ecpanhu2.png",
      2362,
      1237
    ),
    authors: ["本間大一優", "宮下芳明"],
    presentationType: null,
    awards: ["一般セッション優秀賞", "レコメンデモ認定", "対話発表賞"],
  },
  {
    title:
      "多視点からの見た目が変化する料理のための二次元可食レンチキュラレンズデザインシステム",
    href: "/researches/7FRGL3WmxFr99ESFMaZqcN",
    isExternal: false,
    thumbnailImg: ctfImage(
      "4J9bE809W25xr7vOICHcGW/52a9e40c9ba4d11d75ab976eab4aa491/LENSEC2024.png",
      1910,
      1000
    ),
    authors: ["吉本健義", "湊祥輝", "宮下芳明"],
    presentationType: null,
    awards: [
      "特選セッション最優秀賞",
      "特選セッション発表認定",
      "対話発表賞",
      "ティザー優秀賞",
    ],
  },
];

/**
 * EC2025参加報告（https://www.miyashita.com/news/ec2025）の実データ
 * 共著者が多い発表（11〜12名）を含む
 */
export const ec2025PresentationsMock: PresentationModel[] = [
  {
    title: "AromaSynth: 飲料に多様な香りを付与する嗅覚メディア",
    href: "/researches/gpHnuzCkNrVmEJoj3YLi8",
    isExternal: false,
    thumbnailImg: ctfImage(
      "356clBrNUv81XF6f9yvyZj/a543d0402cdb7b2d539d17eaa837e89f/å__å___EC2025_ã__ã__ã__ã__ã__ã__ã__ç__å___æ__çµ_ç__.png",
      3200,
      1800
    ),
    authors: [
      "小平乙寧",
      "千田知佳",
      "笠原暢仁",
      "藤澤秀彦",
      "長谷川紗智",
      "森口敬介",
      "木添博仁",
      "田崎秀征",
      "宮本靖久",
      "細田奈央子",
      "宮下芳明",
    ],
    presentationType: null,
    awards: ["対話発表賞"],
  },
  {
    title: "PTTVX：風味と食感制御を可能にするゾルフードプリンタ",
    href: "/researches/14W428dxNr4fgSE9JTDvnq",
    isExternal: false,
    thumbnailImg: ctfImage(
      "7flYlPMkwhBuM3iO0InKdJ/812e550a4dd40ca9cefc8fe954add63b/ã__ã__ã_ªã__ã__ã__ã__ã__ã___2025-08-25_012707.png",
      1280,
      720
    ),
    authors: [
      "千田知佳",
      "小平乙寧",
      "長谷川紗智",
      "飯塚奈夏",
      "齋藤詞音",
      "遠藤雅大",
      "堤賢太",
      "田崎秀征",
      "宮本靖久",
      "細田奈央子",
      "宮下芳明",
    ],
    presentationType: null,
    awards: ["対話発表賞"],
  },
  {
    title: "Sweet Synthesizer: 甘味をパーソナライズする味覚メディア",
    href: "/researches/6z7WYAPXICvRfnZKkrOG6z",
    isExternal: false,
    thumbnailImg: ctfImage(
      "4yW4NWwXuEHjewhtkGHVfP/cef98236645015b47a2ef11b73e6adec/Sweet_Synthesizerï__ç__å__ã__ã__ã__ã__ã__ã__ã__ã_ºã__ã__å__è__ã__ã__ã__ã__.png",
      1280,
      720
    ),
    authors: ["安地遥", "千田知佳", "宮下芳明"],
    presentationType: null,
    awards: ["対話発表賞"],
  },
  {
    title: "味覚・嗅覚・栄養のメディア化による食の再構築",
    href: "/researches/4Sm8HoKsX6sqAbaT7CiHhF",
    isExternal: false,
    thumbnailImg: ctfImage(
      "2icAImvJBRfMzZuYHNcIpQ/830b2a75b4812392f59a01052cd9be04/EC2025ã__ã__ã__ã__ã__ã__æ__è__ç__ã__ã__ã__ã__ã__ã__.png",
      4000,
      2250
    ),
    authors: ["宮下芳明"],
    presentationType: null,
    awards: ["一般セッション優秀賞"],
  },
  {
    title: "受動的最適化から能動的探索へ ゲーミファイされたフレーバー探索",
    href: "/researches/546as06GJa0iNlPzmsAxua",
    isExternal: false,
    thumbnailImg: ctfImage(
      "6NRgJ0ABWok5DZNtkXXNbf/7c5a804fc0687bf9ccc34cb4c73df7c0/å__å__ç__æ__é__å__ã__ã__è__å__ç__æ__ç__ã___ã__ã__ã__ã__ã__ã__ã__ã__ã__ã__ã__ã__ã__ã__æ__ç___-_1280x720.jpg",
      1280,
      720
    ),
    authors: ["藤澤秀彦", "小平乙寧", "森口敬介", "宮下芳明"],
    presentationType: null,
    awards: ["レコメンデモ認定"],
  },
  {
    title:
      "TeachLeague: 自分が育てたエージェントとチームを組んで競うLearning By Teaching型学習システム",
    href: "/researches/4CaWGjr2W8riCX4OWn7xLy",
    isExternal: false,
    thumbnailImg: ctfImage(
      "5PBwKJ9jI2ZKTRSg4eft9o/23eccb27ce2c9391f04263db32ae3ccf/ã_µã__ã__ã__ã__.png",
      2362,
      1322
    ),
    authors: ["山澤陽太", "宮下芳明"],
    presentationType: null,
    awards: ["レコメンデモ認定"],
  },
  {
    title:
      "NutriSynth：栄養素を添加する「栄養メディア」の提案とパーソナライズされた補完への応用",
    href: "/researches/1MACqCDX5i1MyNvhzIbtDS",
    isExternal: false,
    thumbnailImg: ctfImage(
      "7kA9Ebidf62b6s0TOe4Jr1/1b9e8cbc428cbc65d7c777bc0f741819/Thumbnail.jpg",
      2362,
      1322
    ),
    authors: [
      "松島陽也",
      "千田知佳",
      "小平乙寧",
      "長谷川紗智",
      "飯塚奈夏",
      "齋藤詞音",
      "遠藤雅大",
      "堤賢太",
      "田崎秀征",
      "宮本靖久",
      "細田奈央子",
      "宮下芳明",
    ],
    presentationType: null,
    awards: [],
  },
  {
    title: "TaPrompt：タップ操作による構造化プロンプト 修正システム",
    href: "/researches/2DVm4erIrYyumDc0QIuNoH",
    isExternal: false,
    thumbnailImg: ctfImage(
      "3Q8GoyMzMBNJzw1rfG15py/0aa4892c1dc0a1a63332a8f0564fd7f4/TaPromptã_µã__ã__ç__å__.png",
      1920,
      1080
    ),
    authors: ["林一帆", "宮下芳明"],
    presentationType: null,
    awards: [],
  },
  {
    title:
      "ユーザによって定義される意味空間を用いた能動的動画視聴インタフェース",
    href: "/researches/4ptbjndK4uwJ1VcRG784EL",
    isExternal: false,
    thumbnailImg: ctfImage(
      "3YM2jt63gv5IXWOe2696rV/2b3cef91163b63e372529ee78015ee03/vlcsnap-2025-08-26-08h54m19s409.png",
      1920,
      1080
    ),
    authors: ["岡井尚也", "宮下芳明"],
    presentationType: null,
    awards: [],
  },
];

export const paperModelMock = (faker: Faker): PaperModel => {
  return {
    slug: faker.lorem.slug(),
    title: faker.lorem.sentence(),
    abstract: faker.lorem.paragraph(),
    publishDateStr: faker.date.recent().toISOString(),
    language: faker.helpers.arrayElement(["english", "japanese"]),
    authors: faker.helpers.multiple(() => authorModelMock(faker), {
      count: { min: 1, max: 5 },
    }),
    journalTitle: faker.company.name(),
    type: faker.helpers.arrayElement(Object.values(paperTypeMap)),
    keywords: faker.helpers.multiple(() => faker.lorem.word(), {
      count: { min: 1, max: 5 },
    }),
    thumbnailImg: imageMock(faker),
    publication: {
      url: faker.internet.url(),

      volume: `${faker.number.int({ min: 1, max: 100 })}`,
      issue: `${faker.number.int({ min: 1, max: 100 })}`,
      firstPage: `${faker.number.int({ min: 1, max: 100 })}`,
      lastPage: `${faker.number.int({ min: 1, max: 100 })}`,
      publisher: faker.company.name(),
      copyrightHolder: faker.company.name(),
      quotation: "quotation",
      customMetaList: [],
    },
    pdfUrl: faker.internet.url(),
    hero: {
      type: "image",
      image: {
        src: faker.image.urlPicsumPhotos({
          width: 1200,
          height: 630,
        }),
        width: 1200,
        height: 630,
      },
    },
  };
};

export const projectModelMock = (faker: Faker): ProjectModel => {
  return {
    slug: faker.lorem.slug(),
    title: faker.lorem.sentence(),
    category: faker.company.buzzNoun(),
    thumbnailImg: imageMock(faker),
    contentMd: faker.lorem.paragraphs(),
  };
};
