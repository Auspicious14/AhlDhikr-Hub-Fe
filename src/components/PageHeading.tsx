import { cn } from "@/lib/cn";

export const PageHeading = ({
  title,
  description,
  centered,
}: {
  title: string;
  description?: string;
  centered?: boolean;
}) => (
  <div className={cn("mb-10", centered && "text-center")}>
    <h1 className="text-balance text-3xl sm:text-4xl lg:text-5xl">{title}</h1>
    {description && (
      <p className={cn("mt-3 max-w-2xl text-lg text-fg-muted", centered && "mx-auto")}>{description}</p>
    )}
  </div>
);
