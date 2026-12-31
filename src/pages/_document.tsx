import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    // next-themes sets the theme class on <html> before React hydrates.
    <Html lang="en" dir="ltr" suppressHydrationWarning>
      <Head />
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
