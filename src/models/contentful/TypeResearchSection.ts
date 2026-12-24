import type { ChainModifiers, Entry, EntryFieldTypes, EntrySkeletonType, LocaleCode } from "contentful";
import type { TypePaperSkeleton } from "./TypePaper";

export interface TypeResearchSectionFields {
    name: EntryFieldTypes.Symbol;
    heading: EntryFieldTypes.Symbol;
    description?: EntryFieldTypes.Text;
    papers?: EntryFieldTypes.Array<EntryFieldTypes.EntryLink<TypePaperSkeleton>>;
}

export type TypeResearchSectionSkeleton = EntrySkeletonType<TypeResearchSectionFields, "researchSection">;
export type TypeResearchSection<Modifiers extends ChainModifiers, Locales extends LocaleCode = LocaleCode> = Entry<TypeResearchSectionSkeleton, Modifiers, Locales>;
