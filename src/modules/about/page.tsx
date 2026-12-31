import { Card } from "@/components/Card";
import { PageLayout } from "@/components/layout/PageLayout";
import { PageHeading } from "@/components/PageHeading";

const AboutPage = () => (
  <PageLayout title="About Us - AhlDhikr Hub" description="Learn more about AhlDhikr Hub and our mission." className="max-w-3xl">
    <PageHeading centered title="About AhlDhikr Hub" />
    <Card padding="lg">
      <p className="text-lg leading-relaxed">
        AhlDhikr Hub is a dedicated platform for Muslims to ask questions and get answers based on the Quran and
        Sahih Hadith. Our mission is to provide a reliable and accessible source of Islamic knowledge for the Ummah.
      </p>
    </Card>
  </PageLayout>
);

export default AboutPage;
