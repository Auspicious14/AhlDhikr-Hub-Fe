import Link from "next/link";
import { LegalPage, LegalSection } from "@/components/LegalPage";

const PrivacyPage = () => (
  <LegalPage title="Privacy Policy" description="What AhlDhikr Hub stores about you, why, and how to have it removed." updated="1 January 2027">
    <LegalSection title="Your questions are public">
      <p>
        When you ask a question, we save the question and its answer. Each one gets its own page that anyone can open,
        and it can appear under recent questions. We do not show who asked it and we do not link it to your account.
      </p>
      <p>Please do not put names, contact details or other private information in a question.</p>
    </LegalSection>

    <LegalSection title="What we store">
      <ul>
        <li><strong>Your account, if you create one:</strong> your email address and your name if you give it. If you use a password, we store only a scrambled (hashed) form of it. If you sign in with Google, we receive your email address, name and Google account ID, never your Google password.</li>
        <li><strong>Questions and answers:</strong> as described above.</li>
        <li><strong>Contact messages:</strong> the name, email address and message you send through the contact form, so that we can read and answer it.</li>
      </ul>
      <p>We do not show ads, we do not use analytics trackers, and we do not sell your information.</p>
    </LegalSection>

    <LegalSection title="What stays in your browser">
      <ul>
        <li>A cookie that keeps you signed in for up to 7 days.</li>
        <li>Cookies that remember your language and font size for up to a year, and a setting for light or dark mode.</li>
        <li>The answers you save in My Dhikr. They stay on your device, and clearing your browser data removes them.</li>
      </ul>
      <p>The Google sign-in button is provided by Google, which may set its own cookies.</p>
    </LegalSection>

    <LegalSection title="Companies that help us run the site">
      <ul>
        <li><strong>Google (Gemini)</strong> receives your question and writes the answer. Google may use questions and answers to improve its products, and its reviewers may read them. We do not send your name or email address with the question.</li>
        <li><strong>Cloudflare</strong> receives your question so that we can search our sources for it.</li>
        <li><strong>Neon</strong> hosts our databases.</li>
        <li><strong>Vercel</strong> hosts the site. Like any web host, it handles technical details such as your IP address, and its logs can briefly contain the questions asked.</li>
        <li><strong>Google Sign-In</strong> is used only if you choose to sign in with Google.</li>
      </ul>
      <p>These companies may process information in countries other than yours.</p>
    </LegalSection>

    <LegalSection title="How long we keep it, and your choices">
      <p>
        We keep accounts, questions and contact messages until we delete them or you ask us to. To see, correct or
        delete what we hold about you, or to have a question page removed, write to us through
        the <Link href="/contact">contact page</Link>. We may need to check that the request comes from you.
      </p>
    </LegalSection>

    <LegalSection title="Changes">
      <p>If we change this policy, we will update this page and the date at the top.</p>
    </LegalSection>
  </LegalPage>
);

export default PrivacyPage;
