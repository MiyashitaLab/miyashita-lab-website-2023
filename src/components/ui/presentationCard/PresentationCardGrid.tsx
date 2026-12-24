import { FC } from "react";

import { PresentationCard } from "./PresentationCard";

import { PresentationModel } from "@/models/models";

export type PresentationCardGridProps = {
  presentations: PresentationModel[];
};

/**
 * 論文カードを並べたグリッド
 */
export const PresentationCardGrid: FC<PresentationCardGridProps> = ({
  presentations,
}) => {
  return (
    <ul className={"grid grid-cols-1 gap-6 sm:grid-cols-2"}>
      {presentations.map((presentation, i) => (
        <li key={`${presentation.title}-${i}`}>
          <PresentationCard {...presentation} />
        </li>
      ))}
    </ul>
  );
};
