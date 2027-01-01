import Link from "next/link";
import { LegalPage, LegalSection } from "@/components/LegalPage";

const TermsPage = () => (
  <LegalPage title="Terms of Service" description="The terms for using AhlDhikr Hub." updated="1 January 2027">
    <LegalSection title="Using AhlDhikr Hub">
      <p>
        AhlDhikr Hub answers questions about Islam and shows the sources behind each answer. By using the site you agree
        to these terms. You must be at least 18 years old to use it.
      </p>
    </LegalSection>

    <LegalSection title="How answers are made">
      <ul>
        <li>Answers are written by AI from the Quran, hadith and tafsir passages shown with them. No person checks each answer before you see it.</li>
        <li>AI can make mistakes, and a translation may not carry the full meaning of the Arabic. The sources are there so that you can check an answer for yourself.</li>
        <li>Answers are general information. They are not a personal religious ruling (fatwa), and they are not medical, legal or financial advice.</li>
      </ul>
    </LegalSection>

    <LegalSection title="Your questions">
      <p>
        Questions and answers are saved and shown publicly, as our <Link href="/privacy">Privacy Policy</Link> explains.
        By asking a question, you allow us to store and show it. We may remove any question or answer.
      </p>
    </LegalSection>

    <LegalSection title="Please do not">
      <ul>
        <li>Post private information about yourself or anyone else.</li>
        <li>Use the site to abuse, threaten or spread hatred against anyone, or to break the law.</li>
        <li>Attack or overload the site, get around its limits, or copy it in bulk with automated tools.</li>
        <li>Present an answer as the words of a scholar or as an official ruling.</li>
      </ul>
    </LegalSection>

    <LegalSection title="Your account">
      <p>
        Keep your sign-in details safe. You are responsible for what is done through your account. We may close accounts
        that break these terms. You can ask us to delete your account through the <Link href="/contact">contact page</Link>.
      </p>
    </LegalSection>

    <LegalSection title="Our responsibility">
      <p>
        The site is provided as it is. We work to keep it accurate and available, but we cannot promise that it will
        always be either. As far as the law allows, we are not responsible for losses that come from relying on an
        answer or from the site being unavailable. Nothing here removes rights that the law gives you.
      </p>
    </LegalSection>

    <LegalSection title="Changes and contact">
      <p>
        If we change these terms, we will update this page and the date at the top. Questions are welcome through
        the <Link href="/contact">contact page</Link>.
      </p>
    </LegalSection>
  </LegalPage>
);

export default TermsPage;
