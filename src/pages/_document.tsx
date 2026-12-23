import { Html, Main, Head, NextScript } from "next/document";
import { ColorModeScript } from "@chakra-ui/react";
import React from "react";
import theme from "../layout/theme";

// Page-specific tags (title, description, Open Graph) live in components/Meta.
const NextDocument = () => {
  return (
    <Html lang="en">
      <Head>
        <link rel="icon" href="/profile_picture.png" />
        <link rel="apple-touch-icon" href="/profile_picture.png" />
        <meta name="application-name" content="Kevin Hu" />
        <meta name="apple-mobile-web-app-title" content="Kevin Hu" />
        <meta name="format-detection" content="telephone=no" />

        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
        />
      </Head>
      <body>
        {/* Applies the saved colour mode before the first paint. */}
        <ColorModeScript initialColorMode={theme.config.initialColorMode} />
        <Main />
        <NextScript />
      </body>
    </Html>
  );
};

export default NextDocument;
