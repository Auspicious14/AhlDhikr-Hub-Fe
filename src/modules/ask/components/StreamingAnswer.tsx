import { useMemo, useState } from "react";
import Link from "next/link";
import { Check, Copy, ExternalLink } from "lucide-react";
import { toast } from "sonner";
import { AiNotice, AnswerBody } from "@/components/AnswerBody";
import { Button, buttonVariants } from "@/components/Button";
import { Card } from "@/components/Card";
import { SourceList } from "@/components/sources/SourceList";
import { renderAnswer } from "@/lib/richText";
import type { Source } from "@/modules/answer/model";

interface StreamingAnswerProps {
  answer: string;
  sources: Source[];
  isStreaming: boolean;
  slug: string | null;
}

const StreamingAnswer = ({ answer, sources, isStreaming, slug }: StreamingAnswerProps) => {
  const [copied, setCopied] = useState(false);

  const html = useMemo(() => renderAnswer(answer), [answer]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(answer);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Could not copy the answer.");
    }
  };

  return (
    <div className="grid items-start gap-8 lg:grid-cols-12">
      <Card padding="lg" className="lg:col-span-7" aria-busy={isStreaming}>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl">Answer</h2>
          <div className="flex gap-2">
            <Button variant="secondary" size="sm" onClick={copy} disabled={!answer}>
              {copied ? <Check className="h-4 w-4" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}
              {copied ? "Copied" : "Copy"}
            </Button>
            {slug && (
              <Link href={`/ask/${slug}`} className={buttonVariants({ variant: "outline", size: "sm" })}>
                <ExternalLink className="h-4 w-4" aria-hidden />
                Open page
              </Link>
            )}
          </div>
        </div>
        <AnswerBody html={html} streaming={isStreaming} />
        {!isStreaming && (
          <div className="mt-6 border-t border-line pt-4">
            <AiNotice />
          </div>
        )}
      </Card>
      <div className="lg:col-span-5">
        <SourceList sources={sources} />
      </div>
    </div>
  );
};

export default StreamingAnswer;
