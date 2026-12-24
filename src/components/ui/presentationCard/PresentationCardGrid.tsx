import { FC } from "react";

import { PresentationCard } from "./PresentationCard";

import { PresentationModel } from "@/models/models";

export type PresentationCardGridProps = {
  presentations: PresentationModel[];
  /**
   * 発表情報（学会名・論文誌名と年）を表示するか
   * @default false
   */
  showVenue?: boolean;
};

/**
 * 論文カードを並べたグリッド
 */
export const PresentationCardGrid: FC<PresentationCardGridProps> = ({
  presentations,
  showVenue = false,
}) => {
  return (
    <ul className={"grid grid-cols-1 gap-6 sm:grid-cols-2"}>
      {presentations.map((presentation, i) => (
        <li key={`${presentation.title}-${i}`}>
          <PresentationCard {...presentation} showVenue={showVenue} />
        </li>
      ))}
    </ul>
  );
};
