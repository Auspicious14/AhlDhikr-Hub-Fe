import { ReactNode } from "react";
import { Languages, Moon, Type, type LucideIcon } from "lucide-react";
import { Card } from "@/components/Card";
import { PageLayout } from "@/components/layout/PageLayout";
import { PageHeading } from "@/components/PageHeading";
import { SegmentedControl } from "@/components/SegmentedControl";
import { Switch } from "@/components/Switch";
import { useThemeToggle } from "@/hooks/useThemeToggle";
import { useSettings } from "./context";

const FONT_SIZES = [
  { value: "90", label: "Small" },
  { value: "100", label: "Medium" },
  { value: "115", label: "Large" },
  { value: "130", label: "Larger" },
];

const LANGUAGES = [
  { value: "en", label: "English" },
  { value: "ar", label: "العربية" },
] as const;

const Row = ({ icon: Icon, title, description, children }: { icon: LucideIcon; title: string; description: string; children: ReactNode }) => (
  <div className="flex flex-wrap items-center justify-between gap-4 p-5">
    <div className="flex items-center gap-4">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-button bg-surface-raised text-accent-text">
        <Icon className="h-5 w-5" aria-hidden />
      </span>
      <div>
        <h3 className="font-sans text-base font-semibold">{title}</h3>
        <p className="text-sm text-fg-muted">{description}</p>
      </div>
    </div>
    <div className="ms-auto shrink-0">{children}</div>
  </div>
);

const Section = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="mt-8">
    <h2 className="mb-3 text-xl">{title}</h2>
    <Card padding="none" className="divide-y divide-line">{children}</Card>
  </section>
);

const SettingsPage = () => {
  const { mounted, isDark, toggle } = useThemeToggle();
  const { fontSize, setFontSize, language, setLanguage, isMounted } = useSettings();

  return (
    <PageLayout title="Settings - AhlDhikr Hub" description="Manage display and language settings." className="max-w-3xl">
      <PageHeading title="Settings" />
      {mounted && isMounted && (
        <>
          <Section title="Appearance">
            <Row icon={Moon} title="Dark mode" description="Easier on the eyes at night.">
              <Switch checked={isDark} onChange={toggle} label="Dark mode" />
            </Row>
          </Section>
          <Section title="Text">
            <Row icon={Type} title="Font size" description="Applies across the whole app.">
              <SegmentedControl label="Font size" value={String(fontSize)} options={FONT_SIZES} onChange={(v) => setFontSize(Number(v))} />
            </Row>
          </Section>
          <Section title="Language">
            <Row icon={Languages} title="Interface language" description="Arabic currently changes the reading direction only.">
              <SegmentedControl label="Interface language" value={language} options={LANGUAGES} onChange={setLanguage} />
            </Row>
          </Section>
        </>
      )}
    </PageLayout>
  );
};

export default SettingsPage;
