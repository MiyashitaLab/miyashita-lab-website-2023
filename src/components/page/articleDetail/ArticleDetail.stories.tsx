import { StoryObj } from "@storybook/nextjs";

import { ArticleDetail } from "./ArticleDetail";

import {
  conferencePresentationsMock,
  ec2024PresentationsMock,
  ec2025PresentationsMock,
} from "@/models/mockData";
import { Layout } from "src/components/page/layout";

import type { Meta } from "@storybook/nextjs";

const meta: Meta<typeof ArticleDetail> = {
  title: "Pages/ArticleDetail",
  component: ArticleDetail,
};

export default meta;

type Story = StoryObj<typeof ArticleDetail>;

export const News: Story = {
  args: {
    title: "インタラクション2023に参加しました",
    type: "news",
    date: new Date("2023-03-28"),
    content: `2023年3月1日～3日にで開催されたインタラクション2023に参加しました！

宮下研からは4件の発表が行われました（B3デモx1、B4デモx1、M1登壇x1、M2デモx1）`,
  },
  render: (args) => (
    <Layout>
      <ArticleDetail {...args} />
    </Layout>
  ),
};

export const ConferenceReport: Story = {
  args: {
    title: "WISS2025に参加しました",
    type: "news",
    date: new Date("2025-12-05"),
    content: `2025年12月3日～12月5日に北海道定山渓ビューホテルにて開催された第33回インタラクティブシステムとソフトウェアに関するワークショップ(WISS2025)に参加しました。宮下研究室からは6件の発表が行われ、3件の表彰をいただきました。

議論に参加いただき、誠にありがとうございました。`,
    presentations: conferencePresentationsMock,
  },
  render: (args) => (
    <Layout>
      <ArticleDetail {...args} />
    </Layout>
  ),
};

export const ConferenceReportEC2024: Story = {
  name: "Conference Report (EC2024)",
  args: {
    title: "EC2024に参加しました",
    type: "news",
    date: new Date("2024-09-04"),
    content: `2024年9月2日～9月4日に北海道情報大学で開催されたエンタテインメントコンピューティング2024に参加しました。

宮下研からは6件の発表が行われ、多くの表彰をいただきました。皆さんから多くの議論、フィードバックをいただきました。ありがとうございました！`,
    presentations: ec2024PresentationsMock,
  },
  render: (args) => (
    <Layout>
      <ArticleDetail {...args} />
    </Layout>
  ),
};

export const ConferenceReportEC2025: Story = {
  name: "Conference Report (EC2025)",
  args: {
    title: "EC2025に参加しました",
    type: "news",
    date: new Date("2025-08-27"),
    content: `2025年8月25日～8月27日に日本大学文理学部キャンパスで開催されたエンタテインメントコンピューティング2025に参加しました。

宮下研からは9件の発表が行われ、多くの表彰をいただきました。`,
    presentations: ec2025PresentationsMock,
    contentAfterPapers: `【各賞について】

<一般セッション優秀賞>
一般セッションに投稿された研究の中で優れた研究におくられます

<レコメンデモ認定>
専門家推薦に基づき、デモ発表で優秀な研究発表におくられます

<対話発表賞>
参加者投票に基づき、デモ・ポスター発表で優秀な研究発表におくられます`,
  },
  render: (args) => (
    <Layout>
      <ArticleDetail {...args} />
    </Layout>
  ),
};

export const Project: Story = {
  args: {
    title: "Thickness Control Technique",
    type: "project",
    content: `
<iframe width="560" height="315" src="https://www.youtube-nocookie.com/embed/fL9W5oxfj3g" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
    
We present a printing technique that controls the thickness of objects by increasing and decreasing the amount of material extruded during printing. Using this technique, printers can dynamically control thickness and output thicker objects without a staircase effect. This technique allows users to print aesthetic pattern sheets and objects that are tactile without requiring any new hardware. This extends the capabilities of fused deposition modeling (FDM) 3D printers in a simple way. We describe a method of generating and calculating a movement path for printing tactile sheets, and demonstrate the usage and processing of example objects.

- Haruki Takahashi and Homei Miyashita. Thickness Control Technique for Printing Tactile Sheets with Fused Deposition Modeling, In Adjunct Proc. of UIST’16, pp.51-53, 2016.
`,
  },
  render: (args) => (
    <Layout>
      <ArticleDetail {...args} />
    </Layout>
  ),
};
