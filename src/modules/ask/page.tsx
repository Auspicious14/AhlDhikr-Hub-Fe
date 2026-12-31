import { PageLayout } from "@/components/layout/PageLayout";
import { PageHeading } from "@/components/PageHeading";
import QuestionForm from "./components/QuestionForm";
import RecentQuestions from "./components/RecentQuestions";

const AskPage = () => (
  <PageLayout
    title="Ask a Question - AhlDhikr Hub"
    description="Ask any Islamic question and get answers sourced from the Quran and Sahih Hadith."
  >
    <PageHeading
      centered
      title="Seek Knowledge from Authentic Sources"
      description="Get answers drawn from the Quran and Sahih Hadith, with citations."
    />
    <QuestionForm />
    <RecentQuestions />
  </PageLayout>
);

export default AskPage;
