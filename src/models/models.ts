import { CMSImageWithSize } from "@/components/feature/wrapImage";

export type GeneralPageModel = {
  slug: string;
  title: string;
  centering: boolean;
  contentMd: string;
};

export type AuthorModel = {
  id: string;
  fullName: string;
  familyName: {
    ja: string;
    en: string;
  };
  givenName: {
    ja: string;
    en: string;
  };
};

export type PartialMemberModel = {
  slug: string;
  name: string;
  thumbnailImg: CMSImageWithSize;
  displayRole: string;
  roleSortOrder: number;
  active: boolean;
};

export type MemberModel = PartialMemberModel & {
  author: AuthorModel | null;
  institution: string;
  contentMd: string;
  achievementMd: string;
};

export type PartialNewsModel = {
  slug: string;
  title: string;
  dateStr: string;
  thumbnailImg: CMSImageWithSize;
};

export type NewsModel = PartialNewsModel & {
  contentMd: string;
  /**
   * 学会参加報告などで紹介する発表一覧（本文の後に論文カードとして表示）
   */
  presentations: PresentationModel[];
};

/**
 * 学会参加報告の論文カード1枚分
 * 論文エントリが紐付いていればそこから自動で埋め、個別に入力された値があればそちらを優先する
 */
export type PresentationModel = {
  title: string;
  href: string | null;
  isExternal: boolean;
  thumbnailImg: CMSImageWithSize;
  authors: string[];
  presentationType: string | null;
  awards: string[];
};

export type PartialPaperModel = {
  slug: string;
  title: string;
  abstract: string | null;
  publishDateStr: string;
  language: "english" | "japanese";
  authors: AuthorModel[];
  type: {
    en: string;
    ja: string;
  };
  journalTitle: string;
  keywords: string[];
  thumbnailImg: CMSImageWithSize;
};

export type PaperModel = PartialPaperModel & {
  publication: {
    url: string | null;
    volume: string | null;
    issue: string | null;
    firstPage: string | null;
    lastPage: string | null;
    publisher: string | null;
    copyrightHolder: string | null;
    quotation: string;
    customMetaList: {
      key: string;
      value: string;
    }[];
  };
  pdfUrl: string | null;
  hero: PaperHeroModel | null;
};

export type PaperHeroModel =
  | {
      type: "image";
      image: CMSImageWithSize;
    }
  | {
      type: "youtube";
      youtubeId: string;
    }
  | {
      type: "slide";
      slidePdfUrl: string;
    };

export type PartialProjectModel = {
  slug: string;
  title: string;
  thumbnailImg: CMSImageWithSize;
  category: string;
};

export type ProjectModel = PartialProjectModel & {
  contentMd: string;
};

export type TopPageModel = {
  title: string;
  topImg: CMSImageWithSize;
  description: string;
};
