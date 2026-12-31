import Link from "next/link";
import Head from "next/head";
import { Bookmark, BookmarkCheck, MessageCircleQuestion } from "lucide-react";
import { toast } from "sonner";
import { AiNotice, AnswerBody } from "@/components/AnswerBody";
import { Badge } from "@/components/Badge";
import { Button, buttonVariants } from "@/components/Button";
import { PageLayout } from "@/components/layout/PageLayout";
import { SourceList } from "@/components/sources/SourceList";
import { toJsonLd, toPlainText } from "@/lib/text";
import { useMyDhikr } from "../my-dhikr/context";
import Breadcrumbs from "./components/Breadcrumbs";
import ShareButtons from "./components/ShareButtons";
import { Answer } from "./model";

const AnswerPage = ({ answer, answerHtml }: { answer: Answer; answerHtml: string }) => {
  const { saveAnswer, removeAnswer, isSaved } = useMyDhikr();
  const saved = isSaved(answer.slug);

  const toggleSaved = () => {
    if (saved) {
      removeAnswer(answer.slug);
      toast("Removed from My Dhikr.");
      return;
    }
    const { slug, question, answerSnippet, source, category } = answer;
    saveAnswer({ slug, question, answerSnippet, source, category });
    toast.success("Saved to My Dhikr.");
  };

  return (
    <PageLayout
      title={`${answer.question} - AhlDhikr Hub`}
      description={`The answer to the question: ${answer.question}, with sources from the Quran and Sunnah.`}
    >
      <Head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: toJsonLd({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: [
                {
                  "@type": "Question",
                  name: answer.question,
                  acceptedAnswer: { "@type": "Answer", text: toPlainText(answer.answer) },
                },
              ],
            }),
          }}
        />
      </Head>

      <Breadcrumbs question={answer.question} />

      <div className="mt-8 grid items-start gap-12 lg:grid-cols-12">
        <article className="lg:col-span-7">
          {answer.category && <Badge variant="accent">{answer.category}</Badge>}
          <h1 className="mt-3 text-balance text-3xl sm:text-4xl">{answer.question}</h1>
          <div className="mt-6">
            <AnswerBody html={answerHtml} />
          </div>
          <div className="mt-8">
            <AiNotice />
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-line pt-6">
            <Button variant="secondary" onClick={toggleSaved} aria-pressed={saved}>
              {saved ? <BookmarkCheck className="h-4 w-4 text-accent-text" aria-hidden /> : <Bookmark className="h-4 w-4" aria-hidden />}
              {saved ? "Saved" : "Save"}
            </Button>
            <ShareButtons question={answer.question} />
            <Link href="/ask" className={buttonVariants({ variant: "accent", className: "sm:ms-auto" })}>
              <MessageCircleQuestion className="h-4 w-4" aria-hidden />
              Ask another question
            </Link>
          </div>
        </article>

        <aside className="lg:col-span-5">
          <SourceList sources={answer.sources ?? []} />
        </aside>
      </div>
    </PageLayout>
  );
};

export default AnswerPage;
