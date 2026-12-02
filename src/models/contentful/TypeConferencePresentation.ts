import type { ChainModifiers, Entry, EntryFieldTypes, EntrySkeletonType, LocaleCode } from "contentful";
import type { TypePaperSkeleton } from "./TypePaper";

export interface TypeConferencePresentationFields {
    internalName: EntryFieldTypes.Symbol;
    paper?: EntryFieldTypes.EntryLink<TypePaperSkeleton>;
    awards?: EntryFieldTypes.Array<EntryFieldTypes.Symbol>;
    presentationType?: EntryFieldTypes.Symbol;
    title?: EntryFieldTypes.Symbol;
    authors?: EntryFieldTypes.Array<EntryFieldTypes.Symbol>;
    thumbnail?: EntryFieldTypes.AssetLink;
    url?: EntryFieldTypes.Symbol;
}

export type TypeConferencePresentationSkeleton = EntrySkeletonType<TypeConferencePresentationFields, "conferencePresentation">;
export type TypeConferencePresentation<Modifiers extends ChainModifiers, Locales extends LocaleCode> = Entry<TypeConferencePresentationSkeleton, Modifiers, Locales>;
