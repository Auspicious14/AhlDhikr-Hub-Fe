import { ReactNode, useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

interface AccordionProps {
  title: string;
  children: ReactNode;
}

const Accordion = ({ title, children }: AccordionProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const panelId = useId();

  return (
    <div className="border-b border-line">
      <h3 className="font-sans">
        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          aria-expanded={isOpen}
          aria-controls={panelId}
          className="flex w-full items-center justify-between gap-4 py-4 text-left font-semibold text-fg"
        >
          {title}
          <ChevronDown
            aria-hidden
            className={cn("h-5 w-5 shrink-0 text-fg-muted transition-transform", isOpen && "rotate-180")}
          />
        </button>
      </h3>
      <div id={panelId} hidden={!isOpen} className="pb-4 text-fg-muted">
        {children}
      </div>
    </div>
  );
};

export default Accordion;
