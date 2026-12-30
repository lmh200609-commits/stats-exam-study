import { useMemo, useState } from 'react';

interface ClozeBlockProps {
  id: string;
  text: string;
  keywords: string[];
  active: boolean;
}

type Segment = { text: string; isBlank: boolean; key: string };

function buildSegments(id: string, text: string, keywords: string[]): Segment[] {
  const unique = Array.from(new Set(keywords.filter((k) => k && k.trim().length > 0))).sort(
    (a, b) => b.length - a.length
  );
  if (unique.length === 0) return [{ text, isBlank: false, key: `${id}-0` }];

  const escaped = unique.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const re = new RegExp(`(${escaped.join('|')})`, 'g');
  const parts = text.split(re);
  const kwSet = new Set(unique);
  return parts
    .filter((p) => p.length > 0)
    .map((p, idx) => ({
      text: p,
      isBlank: kwSet.has(p),
      key: `${id}-${idx}-${p}`,
    }));
}

export function ClozeBlock({ id, text, keywords, active }: ClozeBlockProps) {
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const segments = useMemo(() => buildSegments(id, text, keywords), [id, text, keywords]);

  if (!active) {
    return <span>{text}</span>;
  }

  return (
    <span>
      {segments.map((seg) => {
        if (!seg.isBlank) {
          return <span key={seg.key}>{seg.text}</span>;
        }
        const isOpen = !!revealed[seg.key];
        return (
          <button
            key={seg.key}
            type="button"
            className={`cloze-blank ${isOpen ? 'is-revealed' : ''}`}
            aria-label={isOpen ? `已显示：${seg.text}` : '点击查看遮盖关键词'}
            onClick={(e) => {
              e.stopPropagation();
              setRevealed((prev) => ({ ...prev, [seg.key]: !prev[seg.key] }));
            }}
          >
            {seg.text}
          </button>
        );
      })}
    </span>
  );
}
