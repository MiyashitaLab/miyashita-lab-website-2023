import { StoryObj } from "@storybook/react";

import { PresentationCard } from "./PresentationCard";

import type { Meta } from "@storybook/react";

const meta: Meta<typeof PresentationCard> = {
  title: "PresentationCard",
  component: PresentationCard,
  render: (args) => (
    <div className={"w-96 p-4"}>
      <PresentationCard {...args} />
    </div>
  ),
};

export default meta;

type Story = StoryObj<typeof PresentationCard>;

export const Basic: Story = {
  args: {
    title:
      "VR環境におけるレイキャストによるオブジェクトの選択成功率推定ツールの提案",
    href: "#",
    isExternal: false,
    thumbnailImg: { src: "./story/1280x720.png", width: 1280, height: 720 },
    authors: ["宮下太郎", "明治花子", "宮下芳明"],
    presentationType: "登壇発表",
    awards: [],
  },
};

export const Award: Story = {
  args: {
    ...Basic.args,
    title:
      "OpticDesigner：多様な光学レンズ効果をカスタマイズ可能な3Dプリントレンズフィルターデザインシステム",
    presentationType: "デモ発表",
    awards: ["対話発表賞（一般）"],
  },
};

export const MultipleAwards: Story = {
  args: {
    ...Basic.args,
    title:
      "Towards Expressive Optics: A Design System for Scene-Specific External Lens Filters",
    presentationType: "Poster",
    awards: ["People's Choice Honorable Mention", "Best Demo"],
  },
};

export const External: Story = {
  args: {
    ...Basic.args,
    title: "ひとさじで多様な味をつくる知育菓子キットの粉体設計",
    href: "https://example.com/proceedings/2-B01.pdf",
    isExternal: true,
    thumbnailImg: { src: "./story/400x400.png", width: 400, height: 400 },
    authors: [],
    presentationType: "ポスター発表",
  },
};

export const NoLinkNoThumbnail: Story = {
  args: {
    ...Basic.args,
    href: null,
    thumbnailImg: { src: "./card-default.png", width: 1200, height: 630 },
    presentationType: null,
  },
};
