import { FC } from "react";

import { WrapImageSized } from "@/components/feature/wrapImage";
import { MarkdownContent } from "@/components/ui/markdownContent";
import { PageLink } from "@/components/ui/pageLink";
import { PresentationCardGrid } from "@/components/ui/presentationCard";
import { MarkdownBlock } from "@/lib/paperCardMarkdown";
import { ROUTES } from "@/lib/routes";
import { MemberModel } from "@/models/models";

export type MemberDetailProps = Omit<MemberModel, "achievementMd"> & {
  hasPapers: boolean;
  /**
   * 業績。論文URLだけの行は論文カードにする
   */
  achievementBlocks: MarkdownBlock[];
};

export const MemberDetail: FC<MemberDetailProps> = ({
  name,
  thumbnailImg,
  displayRole,
  author,
  hasPapers,
  institution,
  contentMd,
  achievementBlocks,
}) => {
  const paperListUrl =
    author && hasPapers ? ROUTES.RESEARCH_AUTHOR_FILTERED(author.fullName) : null;

  const renderImgArea = () => {
    return (
      <div className={"flex flex-col items-center"}>
        <WrapImageSized
          src={thumbnailImg.src}
          alt={""}
          width={200}
          height={200}
        />
        {paperListUrl && (
          <div className={"hidden py-4 text-center text-lg md:block"}>
            <PageLink href={paperListUrl}>論文一覧</PageLink>
          </div>
        )}
      </div>
    );
  };

  const renderIntroductionArea = () => {
    return (
      <>
        <h1 className={"text-3xl font-semibold"}>{name}</h1>
        <p className={"my-2"}>{displayRole}</p>
        <p className={"my-2"}>{institution}</p>
        {paperListUrl && (
          <div className={"md:hidden"}>
            <PageLink href={paperListUrl}>論文一覧</PageLink>
          </div>
        )}
      </>
    );
  };

  //grid-template-areasめちゃくちゃ使いたい

  return (
    <div
      className={"grid auto-rows-auto grid-cols-[auto_1fr] gap-x-8 gap-y-4 p-6"}
    >
      <div className={"col-span-2 row-span-1 md:col-span-1 md:row-span-3"}>
        {renderImgArea()}
      </div>
      <div className={"col-span-2 row-span-1 md:col-span-1 md:row-span-1"}>
        {renderIntroductionArea()}
      </div>
      <hr className={"col-span-2 row-span-1 md:col-span-1 md:row-span-1"} />
      <div className={"col-span-2 row-span-1 md:col-span-1 md:row-span-1"}>
        <MarkdownContent markdown={contentMd} />
      </div>
      <hr className={"col-span-2 row-span-1 md:row-span-1"} />
      <div className={"col-span-2 row-span-1 min-w-0 break-words md:row-span-1"}>
        {achievementBlocks.map((block, i) =>
          block.type === "papers" ? (
            <div key={i} className={"my-6"}>
              <PresentationCardGrid
                presentations={block.presentations}
                showVenue
              />
            </div>
          ) : (
            <MarkdownContent key={i} markdown={block.markdown} />
          )
        )}
      </div>
    </div>
  );
};
