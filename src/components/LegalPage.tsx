import { ReactNode } from "react";
import { Card } from "@/components/Card";
import { PageLayout } from "@/components/layout/PageLayout";
import { PageHeading } from "@/components/PageHeading";

/** Shared frame for the privacy and terms pages. */
export const LegalPage = ({ title, description, updated, children }: { title: string; description: string; updated: string; children: ReactNode }) => (
  <PageLayout title={`${title} - AhlDhikr Hub`} description={description} className="max-w-3xl">
    <PageHeading centered title={title} description={`Last updated ${updated}`} />
    <Card padding="lg" className="space-y-8">{children}</Card>
  </PageLayout>
);

export const LegalSection = ({ title, children }: { title: string; children: ReactNode }) => (
  <section>
    <h2 className="text-xl">{title}</h2>
    <div className="mt-3 space-y-3 leading-relaxed [&_a]:font-semibold [&_a]:text-accent-text [&_a]:underline [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:ps-6">{children}</div>
  </section>
);
