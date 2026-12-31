import { useState } from "react";
import Link from "next/link";
import { Bookmark, Search, SearchX } from "lucide-react";
import { buttonVariants } from "@/components/Button";
import { Chip } from "@/components/Chip";
import { EmptyState } from "@/components/EmptyState";
import { Input } from "@/components/Input";
import { PageLayout } from "@/components/layout/PageLayout";
import { PageHeading } from "@/components/PageHeading";
import { toPlainText } from "@/lib/text";
import SavedAnswerCard from "./components/SavedAnswerCard";
import { useMyDhikr } from "./context";

const MyDhikrPage = () => {
  const { savedAnswers, isLoaded } = useMyDhikr();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string | null>(null);

  const categories = Array.from(new Set(savedAnswers.map((a) => a.category))).filter(Boolean);
  // A category disappears when its last answer is removed; fall back to "All".
  const activeCategory = category && categories.includes(category) ? category : null;
  const needle = query.trim().toLowerCase();
  const results = savedAnswers.filter(
    (a) =>
      (!activeCategory || a.category === activeCategory) &&
      `${a.question} ${toPlainText(a.answerSnippet)}`.toLowerCase().includes(needle)
  );

  return (
    <PageLayout title="My Dhikr - Saved Answers - AhlDhikr Hub" description="Review and manage your saved answers.">
      <PageHeading title="My Dhikr" description="Your saved answers, for reflection and review." />

      {!isLoaded ? (
        <p className="text-fg-muted">Loading...</p>
      ) : savedAnswers.length === 0 ? (
        <EmptyState
          icon={Bookmark}
          title="Your Dhikr is empty"
          description="Save an answer and it will appear here."
          action={<Link href="/ask" className={buttonVariants({ variant: "accent" })}>Ask a Question</Link>}
        />
      ) : (
        <>
          <div className="relative">
            <Search className="pointer-events-none absolute start-4 top-1/2 h-5 w-5 -translate-y-1/2 text-fg-muted" aria-hidden />
            <Input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search your saved answers..."
              aria-label="Search your saved answers"
              className="ps-12"
            />
          </div>
          <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
            <Chip selected={!activeCategory} onClick={() => setCategory(null)}>All</Chip>
            {categories.map((c) => (
              <Chip key={c} selected={activeCategory === c} onClick={() => setCategory(c)}>{c}</Chip>
            ))}
          </div>

          <div className="mt-8">
            {results.length === 0 ? (
              <EmptyState icon={SearchX} title="No matches found" description="Try a different search or category." />
            ) : (
              <ul className="grid gap-4 md:grid-cols-2">
                {results.map((item) => (
                  <li key={item.slug}>
                    <SavedAnswerCard answer={item} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </>
      )}
    </PageLayout>
  );
};

export default MyDhikrPage;
