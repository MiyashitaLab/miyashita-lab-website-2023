import { PresentationModel } from "@/models/models";

/**
 * 論文カードを含むMarkdownを、表示する順に分けたもの
 */
export type MarkdownBlock =
  | { type: "markdown"; markdown: string }
  | { type: "papers"; presentations: PresentationModel[] };

/**
 * 論文ページのURLだけが書かれた行
 * 箇条書き（- URL）や <URL> も許す。[タイトル](URL) はリンクのままにするので含めない
 */
const PAPER_URL_LINE =
  /^ {0,3}(?:[-*+] +)?<?(?:https?:\/\/(?:www\.)?miyashita\.com)?\/researches\/([A-Za-z0-9_-]+)\/?(?:[?#][^\s>]*)?>?\s*$/;

const CODE_FENCE = /^ {0,3}(`{3,}|~{3,})(.*)$/;

type Line = { text: string; paperId: string | null };

const parseLines = (markdown: string): Line[] => {
  let fence: string | null = null;

  return markdown.split(/\r?\n/).map((text) => {
    const [, marker, rest] = text.match(CODE_FENCE) ?? [];
    if (fence !== null) {
      //開始と同じ記号で、同じ長さ以上なら閉じる
      if (marker?.startsWith(fence) && rest.trim() === "") fence = null;
      return { text, paperId: null };
    }
    if (marker) {
      fence = marker;
      return { text, paperId: null };
    }
    return { text, paperId: text.match(PAPER_URL_LINE)?.[1] ?? null };
  });
};

/**
 * カードにする論文のID一覧（重複なし）
 */
export const extractPaperIds = (markdown: string): string[] =>
  Array.from(
    new Set(
      parseLines(markdown).flatMap(({ paperId }) => (paperId ? [paperId] : []))
    )
  );

/**
 * 論文URLだけの行を論文カードに置き換える
 *
 * 続けて書かれたURL（間の空行は無視）は1つのまとまりにする。
 * 論文が見つからないURLは、元のMarkdownのまま（リンクとして）残す
 */
export const splitPaperCards = (
  markdown: string,
  presentations: Record<string, PresentationModel>
): MarkdownBlock[] => {
  const blocks: MarkdownBlock[] = [];
  let lines: string[] = [];

  const flushMarkdown = () => {
    const text = lines.join("\n");
    if (text.trim()) blocks.push({ type: "markdown", markdown: text });
    lines = [];
  };

  parseLines(markdown).forEach(({ text, paperId }) => {
    const presentation = paperId ? presentations[paperId] : undefined;
    if (!presentation) {
      lines.push(text);
      return;
    }

    flushMarkdown();
    const last = blocks[blocks.length - 1];
    if (last?.type === "papers") last.presentations.push(presentation);
    else blocks.push({ type: "papers", presentations: [presentation] });
  });
  flushMarkdown();

  return blocks;
};
