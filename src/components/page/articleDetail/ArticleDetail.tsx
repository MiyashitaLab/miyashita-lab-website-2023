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
   * 本文の後に論文カードとして表示する発表論文（学会参加報告用）
   */
  presentations?: PresentationModel[];
  /**
   * 論文カードの後に表示する本文（【各賞について】など）
   */
  contentAfterPapers?: string | null;
};

/**
 * 本文 → 論文カード（研究紹介）→ 論文カードの後の本文 の順に表示する
 */
export const ArticleDetail: FC<ArticleProps> = ({
  title,
  type,
  date,
  content,
  presentations,
  contentAfterPapers,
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
        {contentAfterPapers && (
          <div className={"mt-12"}>
            <MarkdownContent markdown={contentAfterPapers} />
          </div>
        )}
      </div>
    </article>
  );
};
