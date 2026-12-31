import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { Amiri, Inter, Playfair_Display } from "next/font/google";
import { useState } from "react";
import { ThemeProvider, useTheme } from "next-themes";
import { Toaster } from "sonner";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { GlobalProvider } from "@/lib/GlobalProvider";

const inter = Inter({ subsets: ["latin"] });
const playfair = Playfair_Display({ subsets: ["latin"] });
const amiri = Amiri({ subsets: ["arabic", "latin"], weight: ["400", "700"] });

const ThemedToaster = () => {
  const { resolvedTheme } = useTheme();
  return <Toaster theme={resolvedTheme === "dark" ? "dark" : "light"} richColors position="top-center" />;
};

export default function App({ Component, pageProps }: AppProps) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000, // 1 minute
          },
        },
      })
  );

  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      {/* Set on :root so portals (modals, toasts) get the fonts too. */}
      <style jsx global>{`
        :root {
          --font-inter: ${inter.style.fontFamily};
          --font-playfair: ${playfair.style.fontFamily};
          --font-amiri: ${amiri.style.fontFamily};
        }
      `}</style>
      <QueryClientProvider client={queryClient}>
        <GlobalProvider>
          <ThemedToaster />
          <Component {...pageProps} />
        </GlobalProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}
