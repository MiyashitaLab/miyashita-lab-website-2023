import type { ChainModifiers, Entry, EntryFieldTypes, EntrySkeletonType, LocaleCode } from "contentful";
import type { TypeAuthorSkeleton } from "./TypeAuthor";
import type { TypeResearchSectionSkeleton } from "./TypeResearchSection";

export interface TypeMemberFields {
    name: EntryFieldTypes.Symbol;
    thumbnail?: EntryFieldTypes.AssetLink;
    author?: EntryFieldTypes.EntryLink<TypeAuthorSkeleton>;
    slug: EntryFieldTypes.Symbol;
    role: EntryFieldTypes.Symbol<"professor" | "student">;
    institution: EntryFieldTypes.Symbol;
    content?: EntryFieldTypes.Text;
    achievement?: EntryFieldTypes.Text;
    researchSections?: EntryFieldTypes.Array<EntryFieldTypes.EntryLink<TypeResearchSectionSkeleton>>;
    enrolledYear: EntryFieldTypes.Integer;
    graduatedYear: EntryFieldTypes.Integer;
    status: EntryFieldTypes.Symbol<"auto" | "bachelor" | "doctor" | "enrolled" | "master" | "withdrawn">;
    schoolYear: EntryFieldTypes.Symbol<"B1" | "B2" | "B3" | "B4" | "D1" | "D2" | "D3" | "M1" | "M2" | "auto">;
}

export type TypeMemberSkeleton = EntrySkeletonType<TypeMemberFields, "member">;
export type TypeMember<Modifiers extends ChainModifiers, Locales extends LocaleCode = LocaleCode> = Entry<TypeMemberSkeleton, Modifiers, Locales>;
