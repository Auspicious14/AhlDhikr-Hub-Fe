import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { ExternalLink, Volume2, X } from "lucide-react";
import { Button, buttonVariants } from "@/components/Button";
import type { Source } from "@/modules/answer/model";

/** The backend sends "#" where it has no link yet. */
const isLink = (url?: string) => !!url && url.startsWith("http");

export const SourceDialog = ({ source, onClose }: { source: Source | null; onClose: () => void }) => (
  <Dialog open={source !== null} onClose={onClose} className="relative z-50">
    <div className="fixed inset-0 bg-black/60" aria-hidden />
    <div className="fixed inset-0 flex items-end justify-center sm:items-center sm:p-6">
      <DialogPanel className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-t-card border border-line bg-surface p-6 sm:rounded-card">
        {source && (
          <>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-accent-text">{source.type}</p>
                <DialogTitle className="mt-1 text-xl">{source.citation}</DialogTitle>
              </div>
              <Button variant="ghost" size="icon" onClick={onClose} aria-label="Close">
                <X className="h-5 w-5" />
              </Button>
            </div>

            {source.arabic && (
              <p dir="rtl" lang="ar" className="mt-5 font-arabic text-2xl leading-loose">
                {source.arabic}
              </p>
            )}
            {source.transliteration && <p className="mt-4 italic text-fg-muted">{source.transliteration}</p>}
            <p className="mt-4 whitespace-pre-line leading-relaxed">{source.text}</p>

            {(isLink(source.url) || isLink(source.audioUrl)) && (
              <div className="mt-6 flex flex-wrap gap-3 border-t border-line pt-4">
                {isLink(source.url) && (
                  <a href={source.url} target="_blank" rel="noopener noreferrer" className={buttonVariants({ variant: "outline", size: "sm" })}>
                    <ExternalLink className="h-4 w-4" aria-hidden />
                    View source
                  </a>
                )}
                {isLink(source.audioUrl) && (
                  <a href={source.audioUrl} target="_blank" rel="noopener noreferrer" className={buttonVariants({ variant: "outline", size: "sm" })}>
                    <Volume2 className="h-4 w-4" aria-hidden />
                    Listen
                  </a>
                )}
              </div>
            )}
          </>
        )}
      </DialogPanel>
    </div>
  </Dialog>
);
