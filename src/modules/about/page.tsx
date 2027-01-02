import { Card } from "@/components/Card";
import { PageLayout } from "@/components/layout/PageLayout";
import { PageHeading } from "@/components/PageHeading";

const LINK = "text-accent-text underline underline-offset-4";

const AboutPage = () => (
  <PageLayout title="About Us - AhlDhikr Hub" description="Learn more about AhlDhikr Hub and our mission." className="max-w-3xl">
    <PageHeading centered title="About AhlDhikr Hub" />
    <Card padding="lg">
      <p className="text-lg leading-relaxed">
        AhlDhikr Hub is a dedicated platform for Muslims to ask questions and get answers based on the Quran and
        Sahih Hadith. Our mission is to provide a reliable and accessible source of Islamic knowledge for the Ummah.
      </p>
    </Card>
    <Card padding="lg" className="mt-6">
      <h2 className="font-heading text-2xl font-bold">Our sources</h2>
      <ul className="mt-4 list-disc space-y-3 pl-5 leading-relaxed">
        <li>
          <strong>Quran:</strong> Saheeh International English translation, issued by Noor International Center,
          version 1.1.2, from{" "}
          <a href="https://quranenc.com/en/browse/english_saheeh" target="_blank" rel="noopener noreferrer" className={LINK}>
            QuranEnc.com
          </a>
          .
        </li>
        <li>
          <strong>Hadith:</strong> Sahih al-Bukhari, Sahih Muslim, Sunan Abi Dawud, Jami&apos; at-Tirmidhi, Sunan
          an-Nasa&apos;i, Sunan Ibn Majah and Muwatta Malik. Outside Bukhari and Muslim, we use only hadiths graded
          sahih or hasan, and show who graded them.
        </li>
        <li>
          <strong>Hadith explanations:</strong> hadiths graded sahih or hasan, with their explanations, from{" "}
          <a href="https://hadeethenc.com/en/home" target="_blank" rel="noopener noreferrer" className={LINK}>
            HadeethEnc.com
          </a>
          .
        </li>
        <li>
          <strong>Tafsir:</strong> Tafsir Ibn Kathir in English.
        </li>
        <li>
          <strong>Also:</strong> duas from Hisn al-Muslim and summaries of The Sealed Nectar, a biography of the Prophet.
        </li>
      </ul>
    </Card>
  </PageLayout>
);

export default AboutPage;
