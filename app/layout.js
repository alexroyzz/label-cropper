import Script from "next/script";
import "../src/styles.css";
import { ORIGIN, SITE_NAME } from "../src/site.js";

export const metadata = {
  metadataBase: new URL(ORIGIN),
  title: {
    default: "Free Shipping Label Cropper for Meesho & Flipkart",
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Free online shipping label cropper for Meesho & Flipkart sellers. Crop PDF labels for 4x6 thermal printing in your browser. No signup, no upload.",
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "qKBAbj2bM6b3xG7dpPjqmFMG7f9DEaRGzN15yvTaWYs",
    other: {
      "msvalidate.01": "006D7B4A68BD0B041FEF06E27D0619CD",
    },
  },
  icons: {
    icon: [
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon-192x192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    siteName: "LabelCrop",
    title: "LabelCrop – Free Meesho & Flipkart Label Cropper",
    description:
      "Free online Meesho and Flipkart shipping label cropper. Crop shipping label PDFs into 4x6 thermal printer format.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "LabelCrop Free Meesho and Flipkart Shipping Label Cropper",
      },
    ],
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "LabelCrop – Free Meesho & Flipkart Label Cropper",
    description:
      "Free online Meesho and Flipkart shipping label cropper. Crop shipping label PDFs into 4x6 thermal printer format.",
    images: [
      {
        url: "/og-image.jpg",
        alt: "LabelCrop Free Meesho and Flipkart Shipping Label Cropper",
      },
    ],
  },
};

export const viewport = {
  themeColor: "#f6f7f4",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        {children}
        <noscript>
          Label Cropper crops Meesho and Flipkart shipping label PDFs in your
          browser. Please enable JavaScript to use it.
        </noscript>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-SSNSPQ2QD5"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-SSNSPQ2QD5');
          `}
        </Script>
      </body>
    </html>
  );
}
