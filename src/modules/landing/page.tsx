import Head from "next/head";
import { PageLayout } from "@/components/layout/PageLayout";
import { toJsonLd } from "@/lib/text";
import Hero from "./components/Hero";
import HowItWorks from "./components/HowItWorks";
import WhatToExpect from "./components/WhatToExpect";
import FinalCTA from "./components/FinalCTA";

const TITLE = "AhlDhikr Hub - Islamic Q&A from Quran & Sahih Hadith";
const DESCRIPTION =
  "AhlDhikr Hub is an Islamic Q&A platform where users can ask any faith-related question and get answers sourced directly from the Quran & Sahih Hadith.";

const LandingPage = () => (
  <PageLayout title={TITLE} description={DESCRIPTION} className="space-y-20 sm:space-y-28">
    <Head>
      <meta property="og:title" content={TITLE} />
      <meta property="og:description" content={DESCRIPTION} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content="https://ahldhikr-hub.com" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: toJsonLd({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "AhlDhikr Hub",
            url: "https://ahldhikr-hub.com",
            logo: "https://ahldhikr-hub.com/logo.svg",
            contactPoint: { "@type": "ContactPoint", contactType: "Customer Support", email: "support@ahldhikr-hub.com" },
          }),
        }}
      />
    </Head>
    <Hero />
    <HowItWorks />
    <WhatToExpect />
    <FinalCTA />
  </PageLayout>
);

export default LandingPage;
