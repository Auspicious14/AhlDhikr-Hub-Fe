import { Bot, BookMarked, HelpCircle, ListChecks } from "lucide-react";

const POINTS = [
  { icon: BookMarked, title: "Sources shown", text: "Passages used for an answer are listed beside it." },
  { icon: ListChecks, title: "Check for yourself", text: "Open any source and read its text in full." },
  { icon: HelpCircle, title: "Gaps admitted", text: "When the sources do not settle a question, the answer should say so." },
  { icon: Bot, title: "Written by AI", text: "Answers are built from the cited passages. A personal case, such as a divorce, still needs a scholar." },
];

const WhatToExpect = () => (
  <section>
    <h2 className="text-center text-3xl sm:text-4xl">What to Expect</h2>
    <ul className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
      {POINTS.map(({ icon: Icon, title, text }) => (
        <li key={title} className="border-t-2 border-accent/50 pt-5">
          <Icon className="h-6 w-6 text-accent-text" aria-hidden />
          <h3 className="mt-4 text-lg">{title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-fg-muted">{text}</p>
        </li>
      ))}
    </ul>
  </section>
);

export default WhatToExpect;
