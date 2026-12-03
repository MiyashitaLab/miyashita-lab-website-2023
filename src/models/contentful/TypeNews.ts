import type { ChainModifiers, Entry, EntryFieldTypes, EntrySkeletonType, LocaleCode } from "contentful";
import type { TypePaperSkeleton } from "./TypePaper";

export interface TypeNewsFields {
    title: EntryFieldTypes.Symbol;
    slug: EntryFieldTypes.Symbol;
    date: EntryFieldTypes.Date;
    thumbnail?: EntryFieldTypes.AssetLink;
    content: EntryFieldTypes.Text;
    papers?: EntryFieldTypes.Array<EntryFieldTypes.EntryLink<TypePaperSkeleton>>;
    contentAfterPapers?: EntryFieldTypes.Text;
}

export type TypeNewsSkeleton = EntrySkeletonType<TypeNewsFields, "news">;
export type TypeNews<Modifiers extends ChainModifiers, Locales extends LocaleCode = LocaleCode> = Entry<TypeNewsSkeleton, Modifiers, Locales>;
