import React from "react";
import Banner from "./Banner";
import Content from "./Content";
import Services from "@/app/components/Services";


export const metadata = {
  title: "How to Open a Grocery Franchise in Sambhal | The Buyzaar Mart",
  description:
    "Want to start a grocery franchise in Sambhal? See how The Buyzaar Mart helps you set up a branded grocery store with supply support, training, software and a clear step-by-step process.",
  keywords: [
    "how to open grocery franchise in sambhal",
    "grocery franchise in sambhal",
    "grocery store franchise sambhal",
    "buyzaar mart grocery franchise",
    "start grocery store in sambhal",
    "branded grocery franchise",
    "neighbourhood grocery franchise",
    "FMCG franchise sambhal",
    "supermarket franchise sambhal",
    "mart franchise sambhal",
    "retail franchise sambhal",
    "grocery franchise Uttar Pradesh",
    "FOCM grocery franchise",
    "FOCO grocery franchise",
    "mini mart grocery store",
    "kirana to branded store",
    "grocery business opportunity sambhal",
    "profitable grocery franchise",
    "organised grocery retail",
    "grocery franchise enquiry",
    "grocery franchise contact number",
    "best grocery franchise to open in sambhal",
  ],
  alternates: {
    canonical:
      "https://www.thebuyzaarmart.com/sambhal/how-to-open-grocery-franchise-in-sambhal",
  },
  openGraph: {
    title: "How to Open a Grocery Franchise in Sambhal | The Buyzaar Mart",
    description:
      "Want to start a grocery franchise in Sambhal? See how The Buyzaar Mart helps you set up a branded grocery store with supply support, training, software and a clear step-by-step process.",
    url: "https://www.thebuyzaarmart.com/sambhal/how-to-open-grocery-franchise-in-sambhal",
    siteName: "The Buyzaar Mart",
    images: [
      {
        url: "https://www.thebuyzaarmart.com/images/buyzaar-logo.png",
        width: 1200,
        height: 630,
        alt: "How to Open a Grocery Franchise in Sambhal | The Buyzaar Mart",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Open a Grocery Franchise in Sambhal | The Buyzaar Mart",
    description:
      "Want to start a grocery franchise in Sambhal? See how The Buyzaar Mart helps you set up a branded grocery store with supply support, training, software and a clear step-by-step process.",
    images: ["https://www.thebuyzaarmart.com/images/buyzaar-logo.png"],
  },
  icons: {
    icon: "/images/buyzaar-logo.png",
  },
};


export default function Page() {
  return (
    <>
      <Banner />
      <Content />
      <Services />
    </>
  );
}