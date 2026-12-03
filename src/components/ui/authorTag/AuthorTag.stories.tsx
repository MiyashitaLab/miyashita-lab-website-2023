import { StoryObj } from "@storybook/nextjs";

import { AuthorTag } from "./AuthorTag";

import type { Meta } from "@storybook/nextjs";

const meta: Meta<typeof AuthorTag> = {
  title: "AuthorTag",
  component: AuthorTag,
};

export default meta;

type Story = StoryObj<typeof AuthorTag>;

export const Author = {
  args: {
    thumbnail: {
      src: "./member-default.png",
    },
    name: "宮下芳明",
    href: "#",
  },
} as const satisfies Story;
