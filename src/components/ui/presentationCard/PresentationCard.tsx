import { FC } from "react";

import { BeautifulBreak } from "@/components/feature/beautifulBreak";
import { WrapImageFill } from "@/components/feature/wrapImage";
import { WrapLink } from "@/components/feature/wrapLink";
import { AuthorTag } from "@/components/ui/authorTag";
import { Icon } from "@/components/ui/icon";
import { MemberDefaultImg } from "@/lib/publicImage";
import { ROUTES } from "@/lib/routes";
import { PresentationModel } from "@/models/models";

export type PresentationCardProps = PresentationModel;

/**
 * 学会参加報告で発表した論文を紹介するカード
 *
 * カード全体をタイトルのリンクで覆い（stretched link）、
 * 著者タグは研究詳細ページと同じく著者で絞り込んだ研究一覧へのリンクとして上に重ねる
 * （aタグの入れ子を避けるため）
 */
export const PresentationCard: FC<PresentationCardProps> = ({
  title,
  href,
  isExternal,
  thumbnailImg,
  authors,
  presentationType,
  awards,
}) => {
  const hasAward = awards.length > 0;

  return (
    <div
      className={
        "relative flex h-full flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm"
      }
    >
      {/* 研究詳細ページのヒーロー画像と同じく、切らずに全体を表示する（余白はbg-stone-100） */}
      <div
        className={"relative aspect-video w-full overflow-hidden bg-stone-100"}
      >
        <WrapImageFill
          src={thumbnailImg.src}
          alt={""}
          fit={"contain"}
          sizes={{
            base: "100vw",
            sm: "50vw",
            xl: "640px",
          }}
        />
        {presentationType && (
          <span
            className={
              "absolute left-3 top-3 rounded-full bg-white/90 px-3 py-0.5 text-xs font-semibold text-cyan-800 shadow"
            }
          >
            {presentationType}
          </span>
        )}
      </div>

      <div className={"flex flex-1 flex-col gap-2 p-4"}>
        {hasAward && (
          <ul className={"flex flex-wrap gap-1.5"}>
            {awards.map((award) => (
              <li
                key={award}
                className={
                  "inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-amber-200 via-yellow-50 to-amber-200 px-3 py-0.5 text-xs font-bold text-amber-900 ring-1 ring-amber-300"
                }
              >
                <Icon fontStyle={"solid"} name={"trophy"} size={"xs"} />
                {award}
              </li>
            ))}
          </ul>
        )}

        <p className={"text-lg font-semibold leading-snug text-gray-900"}>
          {href ? (
            <WrapLink
              href={href}
              target={isExternal ? "_blank" : undefined}
              rel={isExternal ? "noopener noreferrer" : undefined}
              className={"after:absolute after:inset-0"}
            >
              <BeautifulBreak>{title}</BeautifulBreak>
            </WrapLink>
          ) : (
            <BeautifulBreak>{title}</BeautifulBreak>
          )}
        </p>

        {/* 著者の表記・折り返しは研究詳細ページ（/researches/[id]）と揃える */}
        {authors.length > 0 && (
          <div className={"relative z-10 flex flex-wrap gap-2"}>
            {authors.map((name, i) => (
              <AuthorTag
                key={`${name}-${i}`}
                name={name}
                thumbnail={MemberDefaultImg} //TODO: 研究詳細ページと同じく仮
                href={ROUTES.RESEARCH_AUTHOR_FILTERED(name)}
              />
            ))}
          </div>
        )}

        {href && (
          <span
            aria-hidden
            className={
              "mt-auto flex items-center justify-end gap-1.5 pt-2 text-sm font-medium text-cyan-700"
            }
          >
            {isExternal ? "外部サイトで見る" : "論文ページへ"}
            <Icon
              fontStyle={"solid"}
              name={isExternal ? "arrow-up-right-from-square" : "arrow-right"}
              size={"xs"}
            />
          </span>
        )}
      </div>
    </div>
  );
};
