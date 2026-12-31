import Link from "next/link";
import { buttonVariants } from "@/components/Button";

const FinalCTA = () => (
  <section id="cta" className="rounded-3xl bg-primary px-6 py-14 text-center text-primary-fg">
    <h2 className="text-3xl sm:text-4xl">Ready to Find Clarity?</h2>
    <p className="mx-auto mt-3 max-w-md text-primary-fg/85">
      Ask your first question and see the sources behind the answer.
    </p>
    <Link href="/ask" className={buttonVariants({ variant: "accent", size: "lg", className: "mt-7" })}>
      Ask Your First Question
    </Link>
  </section>
);

export default FinalCTA;
