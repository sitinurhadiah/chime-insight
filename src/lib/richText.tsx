import { Fragment, ReactNode } from 'react';
import CitationChip from '../components/CitationChip';
import Term from '../components/Term';
import { REFERENCES_BY_ID } from '../data/caseStudyData';
import { GLOSSARY, GLOSSARY_BY_ID, GlossaryEntry } from '../data/glossary';

export type RichNode =
  | { type: 'text'; text: string }
  | { type: 'term'; entry: GlossaryEntry; display: string }
  | { type: 'citations'; refIds: number[] };

interface AliasMatcher {
  alias: string;
  entry: GlossaryEntry;
  regex: RegExp;
}

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function isCaseSensitiveAlias(alias: string): boolean {
  return /^[A-Z0-9.\s-]+$/.test(alias) && /[A-Z]/.test(alias);
}

const ALIAS_MATCHERS: AliasMatcher[] = GLOSSARY.filter((entry) => !entry.manualOnly)
  .flatMap((entry) =>
    entry.aliases.map((alias) => {
      const flags = isCaseSensitiveAlias(alias) ? 'gu' : 'giu';
      return {
        alias,
        entry,
        regex: new RegExp(
          `(?<![\\p{L}\\p{N}])${escapeRegex(alias)}(?![\\p{L}\\p{N}])`,
          flags
        ),
      };
    })
  )
  .sort((a, b) => b.alias.length - a.alias.length);

type SegmentToken =
  | { kind: 'plain'; text: string }
  | { kind: 'manual'; id: string; display: string }
  | { kind: 'citations'; refIds: number[] };

function splitSpecialTokens(input: string): SegmentToken[] {
  const tokens: SegmentToken[] = [];
  const pattern = /\{\{([^|}]+)\|([^}]+)\}\}|((?:\[R\d+\])+)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(input)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ kind: 'plain', text: input.slice(lastIndex, match.index) });
    }

    if (match[1] !== undefined && match[2] !== undefined) {
      tokens.push({ kind: 'manual', id: match[1].trim(), display: match[2] });
    } else if (match[3] !== undefined) {
      const refIds: number[] = [];
      const refPattern = /\[R(\d+)\]/g;
      let refMatch: RegExpExecArray | null;
      while ((refMatch = refPattern.exec(match[3])) !== null) {
        refIds.push(Number(refMatch[1]));
      }
      tokens.push({ kind: 'citations', refIds });
    }

    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < input.length) {
    tokens.push({ kind: 'plain', text: input.slice(lastIndex) });
  }

  return tokens;
}

interface CandidateMatch {
  start: number;
  end: number;
  text: string;
  entry: GlossaryEntry;
}

function findNonOverlappingMatches(plainText: string): CandidateMatch[] {
  const accepted: CandidateMatch[] = [];

  for (const matcher of ALIAS_MATCHERS) {
    matcher.regex.lastIndex = 0;
    let m: RegExpExecArray | null;
    while ((m = matcher.regex.exec(plainText)) !== null) {
      const start = m.index;
      const end = start + m[0].length;
      const overlaps = accepted.some((a) => start < a.end && end > a.start);
      if (!overlaps) {
        accepted.push({
          start,
          end,
          text: m[0],
          entry: matcher.entry,
        });
      }
    }
  }

  accepted.sort((a, b) => a.start - b.start);
  return accepted;
}

export function tokenizeRichParagraph(
  text: string,
  seenTermsInChapter: Set<string> | null,
  autoGlossary = true
): RichNode[] {
  const tokens = splitSpecialTokens(text);
  const nodes: RichNode[] = [];
  let autoCountInParagraph = 0;

  for (const token of tokens) {
    if (token.kind === 'citations') {
      nodes.push({ type: 'citations', refIds: token.refIds });
      continue;
    }

    if (token.kind === 'manual') {
      const entry = GLOSSARY_BY_ID[token.id];
      if (entry) {
        nodes.push({ type: 'term', entry, display: token.display });
      } else {
        nodes.push({ type: 'text', text: token.display });
      }
      continue;
    }

    if (!autoGlossary) {
      nodes.push({ type: 'text', text: token.text });
      continue;
    }

    const matches = findNonOverlappingMatches(token.text);
    let cursor = 0;

    for (const m of matches) {
      if (m.start < cursor) continue;

      const alreadySeen = seenTermsInChapter?.has(m.entry.id) ?? false;
      const canInstall = !alreadySeen && autoCountInParagraph < 3;

      if (canInstall) {
        if (m.start > cursor) {
          nodes.push({ type: 'text', text: token.text.slice(cursor, m.start) });
        }
        nodes.push({ type: 'term', entry: m.entry, display: m.text });
        seenTermsInChapter?.add(m.entry.id);
        autoCountInParagraph += 1;
        cursor = m.end;
      }
    }

    if (cursor < token.text.length) {
      nodes.push({ type: 'text', text: token.text.slice(cursor) });
    }
  }

  return nodes;
}

export function prepareChapterRichArray(
  texts: readonly string[],
  autoGlossary = true
): RichNode[][] {
  const seen = new Set<string>();
  return texts.map((t) => tokenizeRichParagraph(t, seen, autoGlossary));
}

export function prepareChapterRichTexts<T extends Record<string, string>>(
  texts: T,
  autoGlossary = true
): Record<keyof T, RichNode[]> {
  const seen = new Set<string>();
  const result = {} as Record<keyof T, RichNode[]>;
  for (const key of Object.keys(texts) as Array<keyof T>) {
    result[key] = tokenizeRichParagraph(texts[key], seen, autoGlossary);
  }
  return result;
}

export function RichNodes({ nodes }: { nodes: RichNode[] }) {
  return (
    <>
      {nodes.map((node, index) => {
        if (node.type === 'text') {
          return <Fragment key={index}>{node.text}</Fragment>;
        }
        if (node.type === 'term') {
          return (
            <Term key={`${node.entry.id}-${index}`} entry={node.entry}>
              {node.display}
            </Term>
          );
        }
        return (
          <sup key={`cite-group-${index}`} className="ml-1 mr-0.5 align-baseline">
            <span className="inline-flex flex-wrap items-baseline gap-1">
              {node.refIds.map((refId, rIdx) => {
                const ref = REFERENCES_BY_ID[refId];
                if (!ref) {
                  return (
                    <span
                      key={`${refId}-${rIdx}`}
                      className="text-[11px] font-semibold text-[#595959]"
                    >
                      [R{refId}]
                    </span>
                  );
                }
                return <CitationChip key={`${refId}-${rIdx}`} reference={ref} />;
              })}
            </span>
          </sup>
        );
      })}
    </>
  );
}

export function renderRich(
  text: string,
  options?: { autoGlossary?: boolean; seenTerms?: Set<string> }
): ReactNode {
  const nodes = tokenizeRichParagraph(
    text,
    options?.seenTerms ?? null,
    options?.autoGlossary ?? true
  );
  return <RichNodes nodes={nodes} />;
}
