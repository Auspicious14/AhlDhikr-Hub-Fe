import Link from "next/link";
import { BookmarkX } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { toPlainText } from "@/lib/text";
import { useMyDhikr } from "../context";
import type { SavedAnswer } from "../model";

const SavedAnswerCard = ({ answer }: { answer: SavedAnswer }) => {
  const { saveAnswer, removeAnswer } = useMyDhikr();

  const remove = () => {
    removeAnswer(answer.slug);
    toast("Removed from My Dhikr.", { action: { label: "Undo", onClick: () => saveAnswer(answer) } });
  };

  return (
    <Card variant="interactive" className="relative flex h-full flex-col">
      <h2 className="text-lg">
        {/* The link's ::after covers the card, so the whole card is clickable. */}
        <Link href={`/ask/${answer.slug}`} className="after:absolute after:inset-0 after:rounded-card">
          {answer.question}
        </Link>
      </h2>
      <p className="mt-3 line-clamp-3 flex-grow text-sm leading-relaxed text-fg-muted">
        {toPlainText(answer.answerSnippet)}
      </p>
      <div className="mt-5 flex items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {answer.category && <Badge variant="accent">{answer.category}</Badge>}
          {answer.source && <Badge variant="neutral">{answer.source}</Badge>}
        </div>
        <Button variant="ghost" size="icon" className="relative z-10" onClick={remove} aria-label={`Remove “${answer.question}” from My Dhikr`}>
          <BookmarkX className="h-5 w-5" />
        </Button>
      </div>
    </Card>
  );
};

export default SavedAnswerCard;
