import { FC } from "react";

import {
  ArticleHeader,
  ArticleHeaderProps,
} from "@/components/ui/articleHeader";
import { MarkdownContent } from "@/components/ui/markdownContent";
import { PresentationCardSection } from "@/components/ui/presentationCard";
import { PresentationModel } from "@/models/models";

export type ArticleProps = {
  title: string;
  type: ArticleHeaderProps["type"];
  date?: Date;
  content: string;
  /**
   * 本文の後に論文カードとして表示する発表一覧（学会参加報告用）
   */
  presentations?: PresentationModel[];
};

export const ArticleDetail: FC<ArticleProps> = ({
  title,
  type,
  date,
  content,
  presentations,
}) => {
  return (
    <article>
      <ArticleHeader type={type} date={date}>
        {title}
      </ArticleHeader>
      <div className={"p-2"}>
        <MarkdownContent markdown={content} />
        {presentations && presentations.length > 0 && (
          <PresentationCardSection presentations={presentations} />
        )}
      </div>
    </article>
  );
};
