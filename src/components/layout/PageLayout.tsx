import Head from "next/head";
import { ReactNode } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { cn } from "@/lib/cn";
import { BottomNav } from "./BottomNav";

interface PageLayoutProps {
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
}

/** The frame every page sits in: metadata, header, main, footer, mobile navigation. */
export const PageLayout = ({ title, description, children, className }: PageLayoutProps) => (
  <div className="flex min-h-screen flex-col pb-16 md:pb-0">
    <Head>
      <title>{title}</title>
      {description && <meta name="description" content={description} />}
      <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
    </Head>
    <Header />
    <main className={cn("mx-auto w-full max-w-6xl flex-grow px-4 py-10 sm:px-6 sm:py-14", className)}>
      {children}
    </main>
    <Footer />
    <BottomNav />
  </div>
);
