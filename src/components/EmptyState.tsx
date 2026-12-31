import { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { Card } from "@/components/Card";

export const EmptyState = ({
  icon: Icon,
  title,
  description,
  action,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: ReactNode;
}) => (
  <Card variant="flat" padding="lg" className="flex flex-col items-center py-16 text-center">
    <Icon className="h-10 w-10 text-accent-text" aria-hidden />
    <h2 className="mt-5 text-2xl">{title}</h2>
    <p className="mt-2 max-w-md text-fg-muted">{description}</p>
    {action && <div className="mt-6">{action}</div>}
  </Card>
);
