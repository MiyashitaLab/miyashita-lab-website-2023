import { StoryObj } from "@storybook/nextjs";

import { PresentationCardSection } from "./PresentationCardSection";

import { conferencePresentationsMock } from "@/models/mockData";

import type { Meta } from "@storybook/nextjs";

const meta: Meta<typeof PresentationCardSection> = {
  title: "PresentationCardSection",
  component: PresentationCardSection,
  render: (args) => (
    <div className={"mx-auto max-w-screen-lg p-4"}>
      <PresentationCardSection {...args} />
    </div>
  ),
};

export default meta;

type Story = StoryObj<typeof PresentationCardSection>;

export const Basic: Story = {
  args: {
    presentations: conferencePresentationsMock,
  },
};

export const WithoutAward: Story = {
  args: {
    presentations: conferencePresentationsMock.map((p) => ({
      ...p,
      awards: [],
    })),
  },
};
