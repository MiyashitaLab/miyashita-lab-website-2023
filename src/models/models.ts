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
  /**
   * 本人が見出しと論文を自由に決められる研究紹介のセクション（年別・国際/国内別など）
   */
  researchSections: ResearchSectionModel[];
};

/**
 * メンバーページの研究セクション1つ分（見出し + 説明文 + 論文カード）
 */
export type ResearchSectionModel = {
  id: string;
  heading: string;
  descriptionMd: string | null;
  presentations: PresentationModel[];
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
   * 学会参加報告などで紹介する発表論文（本文の後に論文カードとして表示）
   */
  presentations: PresentationModel[];
  /**
   * 発表論文のカードの後に表示する本文（【各賞について】など）。無ければnull
   */
  contentAfterPapersMd: string | null;
};

/**
 * 論文カード1枚分（ニュースや研究セクションに紐付けた論文エントリから作る）
 */
export type PresentationModel = {
  title: string;
  href: string;
  thumbnailImg: CMSImageWithSize;
  authors: string[];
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
