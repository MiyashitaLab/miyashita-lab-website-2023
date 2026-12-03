import { StoryObj } from "@storybook/nextjs";

import { PresentationCard } from "./PresentationCard";

import type { Meta } from "@storybook/nextjs";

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
    thumbnailImg: { src: "./story/1280x720.png", width: 1280, height: 720 },
    authors: ["宮下太郎", "明治花子", "宮下芳明"],
    awards: [],
  },
};

export const Award: Story = {
  args: {
    ...Basic.args,
    title:
      "OpticDesigner：多様な光学レンズ効果をカスタマイズ可能な3Dプリントレンズフィルターデザインシステム",
    awards: ["対話発表賞（一般）"],
  },
};

export const MultipleAwards: Story = {
  args: {
    ...Basic.args,
    title:
      "Towards Expressive Optics: A Design System for Scene-Specific External Lens Filters",
    awards: ["People's Choice Honorable Mention", "Best Demo"],
  },
};

export const SquareThumbnail: Story = {
  args: {
    ...Basic.args,
    title: "ひとさじで多様な味をつくる知育菓子キットの粉体設計",
    thumbnailImg: { src: "./story/400x400.png", width: 400, height: 400 },
  },
};

export const NoThumbnail: Story = {
  args: {
    ...Basic.args,
    thumbnailImg: { src: "./card-default.png", width: 1200, height: 630 },
  },
};
