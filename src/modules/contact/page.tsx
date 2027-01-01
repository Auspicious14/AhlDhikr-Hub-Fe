import { useState } from "react";
import { Form, Formik } from "formik";
import { CheckCircle2, Send } from "lucide-react";
import * as Yup from "yup";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { FormField } from "@/components/FormField";
import { PageLayout } from "@/components/layout/PageLayout";
import { PageHeading } from "@/components/PageHeading";
import { apiClient } from "@/lib/apiClient";

// Same limits as the backend's contact route.
const contactSchema = Yup.object().shape({
  name: Yup.string().trim().max(100, "Name must be at most 100 characters").required("Name is required"),
  email: Yup.string().trim().email("Invalid email").required("Email is required"),
  message: Yup.string()
    .trim()
    .min(10, "Message must be at least 10 characters")
    .max(5000, "Message must be at most 5,000 characters")
    .required("Message is required"),
});

const ContactPage = () => {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  return (
    <PageLayout title="Contact Us - AhlDhikr Hub" description="Get in touch with the AhlDhikr Hub team." className="max-w-xl">
      <PageHeading centered title="Contact Us" />
      <Card padding="lg">
        {sent ? (
          <div role="status" className="text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-primary-text" aria-hidden />
            <h2 className="mt-4 text-2xl">Message sent</h2>
            <p className="mt-2 text-fg-muted">Thank you for writing to us. We have received your message.</p>
            <Button variant="secondary" className="mt-6" onClick={() => setSent(false)}>
              Send another message
            </Button>
          </div>
        ) : (
          <Formik
            initialValues={{ name: "", email: "", message: "", website: "" }}
            validationSchema={contactSchema}
            onSubmit={async (values) => {
              setError("");
              try {
                await apiClient.post("/contact", values);
                setSent(true);
              } catch (err: any) {
                setError(err?.message || "Your message could not be sent. Please try again.");
              }
            }}
          >
            {({ isSubmitting, getFieldProps }) => (
              <Form className="space-y-5" noValidate>
                {error && (
                  <p role="alert" className="rounded-button border border-danger/40 bg-danger/10 p-4 text-sm text-danger">{error}</p>
                )}
                <FormField name="name" label="Name" autoComplete="name" />
                <FormField name="email" label="Email" type="email" autoComplete="email" />
                <FormField name="message" label="Message" multiline />
                {/* Hidden from people. Only bots fill it in, and the backend drops those messages. */}
                <div className="hidden" aria-hidden="true">
                  <input type="text" tabIndex={-1} autoComplete="off" {...getFieldProps("website")} />
                </div>
                <Button type="submit" variant="accent" className="w-full" loading={isSubmitting}>
                  {!isSubmitting && <Send className="h-4 w-4" aria-hidden />}
                  Send Message
                </Button>
              </Form>
            )}
          </Formik>
        )}
      </Card>
    </PageLayout>
  );
};

export default ContactPage;
