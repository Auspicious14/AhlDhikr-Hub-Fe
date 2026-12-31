import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Input, Textarea } from "@/components/Input";
import { PageLayout } from "@/components/layout/PageLayout";
import { PageHeading } from "@/components/PageHeading";

const ContactPage = () => (
  <PageLayout title="Contact Us - AhlDhikr Hub" description="Get in touch with the AhlDhikr Hub team." className="max-w-xl">
    <PageHeading centered title="Contact Us" />
    <Card padding="lg">
      {/* No endpoint receives this yet, so it must not look as if it sends. */}
      <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
        <label className="block text-sm font-semibold">
          Name
          <Input name="name" autoComplete="name" className="mt-2" />
        </label>
        <label className="block text-sm font-semibold">
          Email
          <Input name="email" type="email" autoComplete="email" className="mt-2" />
        </label>
        <label className="block text-sm font-semibold">
          Message
          <Textarea name="message" rows={5} className="mt-2" />
        </label>
        <Button type="submit" variant="accent" className="w-full" disabled>
          Send Message
        </Button>
        <p className="text-center text-sm text-fg-muted">Sending messages is not available yet.</p>
      </form>
    </Card>
  </PageLayout>
);

export default ContactPage;
