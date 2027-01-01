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
    Written by AI from the Quran, hadith and tafsir passages cited here. Open any source to read it in
    full. For a ruling on your own case, such as a divorce or an inheritance, ask a scholar.
  </p>
);
