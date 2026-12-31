import { BookOpenCheck, MessageCircleQuestion, Search } from "lucide-react";
import { Card } from "@/components/Card";

const STEPS = [
  { icon: MessageCircleQuestion, title: "You ask", text: "Type your question in your own words." },
  { icon: Search, title: "We retrieve", text: "The Quran and authentic Hadith are searched for relevant passages." },
  { icon: BookOpenCheck, title: "You receive", text: "A clear answer with the passages it was drawn from." },
];

const HowItWorks = () => (
  <section id="how-it-works" className="scroll-mt-24">
    <h2 className="text-center text-3xl sm:text-4xl">How It Works</h2>
    <ol className="mt-10 grid gap-4 md:grid-cols-3">
      {STEPS.map(({ icon: Icon, title, text }, i) => (
        <li key={title}>
          <Card padding="lg" className="h-full">
            <div className="flex items-center justify-between">
              <span className="flex h-12 w-12 items-center justify-center rounded-button bg-accent/15 text-accent-text">
                <Icon className="h-6 w-6" aria-hidden />
              </span>
              <span className="font-heading text-4xl font-bold text-fg/15" aria-hidden>{i + 1}</span>
            </div>
            <h3 className="mt-6 text-xl">{title}</h3>
            <p className="mt-2 text-fg-muted">{text}</p>
          </Card>
        </li>
      ))}
    </ol>
  </section>
);

export default HowItWorks;
