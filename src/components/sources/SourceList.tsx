import { useState } from "react";
import { BookOpenCheck, ChevronDown } from "lucide-react";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { cn } from "@/lib/cn";
import type { Source } from "@/modules/answer/model";
import { SourceDialog } from "./SourceDialog";

const INITIAL_COUNT = 3;

export const SourceList = ({ sources }: { sources: Source[] }) => {
  const [showAll, setShowAll] = useState(false);
  const [selected, setSelected] = useState<Source | null>(null);

  if (sources.length === 0) return null;
  const visible = showAll ? sources : sources.slice(0, INITIAL_COUNT);

  return (
    <section aria-labelledby="sources-heading">
      <h2 id="sources-heading" className="flex items-center gap-2 border-b border-line pb-3 text-xl">
        <BookOpenCheck className="h-5 w-5 text-accent-text" aria-hidden />
        Cited Sources ({sources.length})
      </h2>
      <ol className="mt-4 space-y-3">
        {visible.map((source, index) => (
          <li key={`${source.citation}-${index}`}>
            <Card variant="interactive" padding="none">
              <button type="button" onClick={() => setSelected(source)} className="w-full rounded-card p-4 text-start">
                <span className="block text-xs font-semibold uppercase tracking-wide text-accent-text">
                  {index + 1}. {source.type}
                </span>
                <span className="mt-1 block font-semibold">{source.citation}</span>
                {source.arabic && (
                  <span dir="rtl" lang="ar" className="mt-2 line-clamp-2 block font-arabic text-xl leading-loose">
                    {source.arabic}
                  </span>
                )}
                <span className="mt-2 line-clamp-4 block text-sm leading-relaxed text-fg-muted">{source.text}</span>
              </button>
            </Card>
          </li>
        ))}
      </ol>
      {sources.length > INITIAL_COUNT && (
        <Button variant="ghost" size="sm" className="mt-3 w-full" aria-expanded={showAll} onClick={() => setShowAll((v) => !v)}>
          {showAll ? "Show fewer" : `Show ${sources.length - INITIAL_COUNT} more`}
          <ChevronDown className={cn("h-4 w-4 transition-transform", showAll && "rotate-180")} aria-hidden />
        </Button>
      )}
      <SourceDialog source={selected} onClose={() => setSelected(null)} />
    </section>
  );
};
