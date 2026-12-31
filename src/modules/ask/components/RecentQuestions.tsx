import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight } from "lucide-react";
import { Card } from "@/components/Card";
import apiClient from "@/lib/apiClient";

interface RecentQuestion {
  question: string;
  slug: string;
}

const fetchRecentQuestions = async (): Promise<RecentQuestion[]> => {
  const response = await apiClient.get<RecentQuestion[]>("/recent-questions", { params: { limit: 9 } });
  return response.data;
};

const RecentQuestions = () => {
  const { data: questions = [], isLoading, isError } = useQuery({
    queryKey: ["recentQuestions"],
    queryFn: fetchRecentQuestions,
  });

  return (
    <section className="mt-16" aria-labelledby="recent-heading">
      <h2 id="recent-heading" className="text-2xl">Recent Questions</h2>
      {isLoading ? (
        <p className="mt-4 text-fg-muted">Loading...</p>
      ) : isError ? (
        <p className="mt-4 text-danger">Failed to load questions.</p>
      ) : questions.length === 0 ? (
        <p className="mt-4 text-fg-muted">No recent questions yet.</p>
      ) : (
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {questions.map((q, i) => (
            <li key={`${q.slug}-${i}`}>
              <Link href={`/ask/${q.slug}`} className="block h-full rounded-card">
                <Card variant="interactive" className="flex h-full items-start justify-between gap-4">
                  <span className="font-medium">{q.question}</span>
                  <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-accent-text rtl:rotate-180" aria-hidden />
                </Card>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

export default RecentQuestions;
