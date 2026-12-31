import { cn } from "@/lib/cn";

/** `html` must come from `renderAnswer`, which sanitises it. */
export const AnswerBody = ({ html, streaming }: { html: string; streaming?: boolean }) => (
  <div
    className={cn("answer-body", streaming && "answer-body-streaming")}
    dangerouslySetInnerHTML={{ __html: html }}
  />
);

export const AiNotice = () => (
  <p className="text-sm text-fg-muted">
    This answer was written by AI from the cited sources and can be wrong. Check the sources, and ask a
    qualified scholar about rulings.
  </p>
);
