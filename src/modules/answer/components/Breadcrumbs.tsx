import Link from "next/link";
import { ChevronRight } from "lucide-react";

const Breadcrumbs = ({ question }: { question: string }) => (
  <nav aria-label="Breadcrumb" className="text-sm text-fg-muted">
    <ol className="flex items-center gap-2">
      <li><Link href="/" className="hover:text-fg">Home</Link></li>
      <ChevronRight className="h-4 w-4 shrink-0 rtl:rotate-180" aria-hidden />
      <li><Link href="/ask" className="hover:text-fg">Ask</Link></li>
      <ChevronRight className="h-4 w-4 shrink-0 rtl:rotate-180" aria-hidden />
      <li aria-current="page" className="min-w-0 truncate text-fg">{question}</li>
    </ol>
  </nav>
);

export default Breadcrumbs;
