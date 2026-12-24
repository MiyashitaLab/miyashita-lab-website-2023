import { FC } from "react";

import { PresentationCard } from "./PresentationCard";

import { Icon } from "@/components/ui/icon";
import { MarkdownContent } from "@/components/ui/markdownContent";
import { PresentationModel } from "@/models/models";

export type PresentationCardSectionProps = {
  presentations: PresentationModel[];
  /**
   * @default "研究紹介"
   */
  heading?: string;
  /**
   * 見出しと論文カードの間に表示する説明文（Markdown）
   */
  descriptionMd?: string | null;
  /**
   * 発表数・表彰数を見出しの横に表示するか
   * @default true
   */
  showCounts?: boolean;
};

/**
 * 論文を紹介するセクション（見出し + 説明文 + 論文カードのグリッド）
 * 学会参加報告の「研究紹介」と、メンバーページの研究セクションで使う
 */
export const PresentationCardSection: FC<PresentationCardSectionProps> = ({
  presentations,
  heading = "研究紹介",
  descriptionMd,
  showCounts = true,
}) => {
  if (presentations.length === 0 && !descriptionMd) return null;

  // 1つの発表で複数受賞することもあるので、賞・認定の数をすべて数える
  const awardCount = presentations.reduce(
    (sum, presentation) => sum + presentation.awards.length,
    0
  );

  return (
    <section className={"mt-12"}>
      <div
        className={
          "mb-6 flex flex-wrap items-end justify-between gap-x-4 gap-y-2 border-b border-gray-200 pb-3"
        }
      >
        <h2 className={"flex items-center gap-3 text-2xl font-semibold"}>
          <span
            className={"inline-block h-7 w-1.5 rounded-full bg-cyan-700"}
            aria-hidden
          />
          {heading}
        </h2>
        {/* 数字と「件の◯◯」の文字のベースラインを両方の項目で揃える */}
        {showCounts && (
          <p className={"flex items-baseline gap-4 text-sm text-gray-600"}>
            <span>
              <span className={"text-lg font-semibold text-gray-900"}>
                {presentations.length}
              </span>
              件の発表
            </span>
            {awardCount > 0 && (
              <span className={"flex items-baseline gap-1.5 text-amber-700"}>
                <Icon fontStyle={"solid"} name={"trophy"} size={"sm"} />
                <span>
                  <span className={"text-lg font-semibold"}>{awardCount}</span>
                  件の表彰
                </span>
              </span>
            )}
          </p>
        )}
      </div>
      {descriptionMd && (
        <div className={"mb-6"}>
          <MarkdownContent markdown={descriptionMd} topLevelHeading={3} />
        </div>
      )}
      {presentations.length > 0 && (
        <ul className={"grid grid-cols-1 gap-6 sm:grid-cols-2"}>
          {presentations.map((presentation, i) => (
            <li key={`${presentation.title}-${i}`}>
              <PresentationCard {...presentation} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};
