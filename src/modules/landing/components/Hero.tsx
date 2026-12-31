import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/Button";
import { Badge } from "@/components/Badge";

const Hero = () => (
  <section className="relative overflow-hidden rounded-3xl border border-line bg-surface px-6 py-16 text-center shadow-card dark:shadow-none sm:px-12 sm:py-24">
    <div
      aria-hidden
      className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgb(var(--primary)/0.28),transparent_60%),radial-gradient(ellipse_at_bottom,rgb(var(--accent)/0.22),transparent_65%)]"
    />
    <div aria-hidden className="absolute inset-0 bg-[url('/geometric-pattern.svg')] opacity-[0.06]" />
    <div className="relative">
      <h1 className="mx-auto max-w-3xl text-balance text-4xl leading-tight sm:text-6xl sm:leading-tight">
        Ask Anything About Islam. Get Answers from the Quran &amp; Sahih Hadith.
      </h1>
      <p className="mx-auto mt-5 max-w-xl text-lg text-fg-muted">
        Every answer lists its sources, so you can check them for yourself.
      </p>
      <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
        <Link href="/ask" className={buttonVariants({ variant: "accent", size: "lg" })}>
          Start Asking
          <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden />
        </Link>
        <Link href="/#how-it-works" className={buttonVariants({ variant: "secondary", size: "lg" })}>
          See How It Works
        </Link>
      </div>
      <div className="mt-8 flex flex-wrap justify-center gap-2">
        <Badge>Quran</Badge>
        <Badge variant="accent">Sahih Hadith</Badge>
        <Badge variant="neutral">Cited sources</Badge>
      </div>
    </div>
  </section>
);

export default Hero;
