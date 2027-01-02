import dynamic from "next/dynamic";
import { Field, Form, Formik } from "formik";
import { Send } from "lucide-react";
import * as Yup from "yup";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { controlClass } from "@/components/Input";
import { apiClient } from "@/lib/apiClient";
import { cn } from "@/lib/cn";
import { useAsk } from "../context";

// Loaded on first answer: it brings the markdown renderer and sanitiser with it.
const StreamingAnswer = dynamic(() => import("./StreamingAnswer"));

const QuestionSchema = Yup.object().shape({
  question: Yup.string()
    .min(15, "Your question is too short. Please provide more detail.")
    .required("Please enter your question."),
});

/** The search databases sleep when the site is quiet, so wake them while the visitor types. */
const wakeSearch = () => {
  fetch(apiClient.getUri({ url: "/warm-up" })).catch(() => {});
};

const QuestionForm = () => {
  const { askQuestionStream, isThinking, isStreaming, sources, answer, error, slug } = useAsk();
  const isProcessing = isThinking || isStreaming;
  const hasResult = !!answer || sources.length > 0;

  return (
    <div className="space-y-8">
      <Card className="mx-auto max-w-3xl" padding="default">
        <Formik
          initialValues={{ question: "" }}
          validationSchema={QuestionSchema}
          onSubmit={(values) => askQuestionStream(values.question)}
        >
          {({ values, errors, touched, dirty, isSubmitting }) => {
            const invalid = !!(touched.question && errors.question);
            return (
              <Form noValidate>
                <label htmlFor="question" className="mb-2 block text-sm font-semibold">
                  Your question
                </label>
                <Field
                  as="textarea"
                  id="question"
                  name="question"
                  rows={4}
                  onFocus={wakeSearch}
                  aria-invalid={invalid}
                  aria-describedby={invalid ? "question-error" : undefined}
                  className={cn(controlClass, "py-3")}
                  placeholder="For example: What is the Islamic ruling on...?"
                  disabled={isProcessing}
                />
                {invalid && (
                  <p id="question-error" role="alert" className="mt-2 text-sm text-danger">
                    {errors.question}
                  </p>
                )}
                <div className="mt-4 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-sm text-fg-muted">{values.question.length} characters, at least 15</p>
                  <Button type="submit" variant="accent" size="lg" loading={isProcessing} disabled={!dirty || isSubmitting}>
                    {!isProcessing && <Send className="h-4 w-4 rtl:rotate-180" aria-hidden />}
                    {isProcessing ? "Searching..." : "Ask"}
                  </Button>
                </div>
              </Form>
            );
          }}
        </Formik>
      </Card>

      {error && (
        <p role="alert" className="mx-auto max-w-3xl rounded-card border border-danger/40 bg-danger/10 p-4 text-danger">
          {error}
        </p>
      )}

      {isThinking && !hasResult && (
        <p role="status" className="mx-auto max-w-3xl animate-pulse text-center text-fg-muted">
          Searching for relevant sources...
        </p>
      )}

      {hasResult && <StreamingAnswer answer={answer} sources={sources} isStreaming={isStreaming} slug={slug} />}
    </div>
  );
};

export default QuestionForm;
