import React from "react";
import Banner from "./Banner";
import Content from "./Content";
import Services from "@/app/components/Services";


export const metadata = {
  title: "How to Start a Retail Franchise in Sambhal | The Buyzaar Mart",
  description:
    "Planning to start a retail franchise in Sambhal? Learn how The Buyzaar Mart helps you launch a branded FMCG retail store with formats, models, support, total investment and a simple process.",
  keywords: [
    "how to start retail franchise in sambhal",
    "retail franchise in sambhal",
    "retail franchise opportunity sambhal",
    "buyzaar mart retail franchise",
    "start retail business in sambhal",
    "FMCG retail franchise",
    "organised retail franchise",
    "neighbourhood retail store franchise",
    "retail store franchise uttar pradesh",
    "mini mart franchise sambhal",
    "super mart franchise",
    "hyper mart franchise",
    "FOCM retail franchise",
    "FOCO retail franchise",
    "branded retail store",
    "retail partner sambhal",
    "franchise business in sambhal",
    "supermarket franchise sambhal",
    "grocery retail franchise",
    "small town retail franchise",
    "retail franchise enquiry",
    "best retail franchise to start in sambhal",
  ],
  alternates: {
    canonical:
      "https://www.thebuyzaarmart.com/sambhal/how-to-start-retail-franchise-in-sambhal",
  },
  openGraph: {
    title: "How to Start a Retail Franchise in Sambhal | The Buyzaar Mart",
    description:
      "Planning to start a retail franchise in Sambhal? Learn how The Buyzaar Mart helps you launch a branded FMCG retail store with formats, models, support, total investment and a simple process.",
    url: "https://www.thebuyzaarmart.com/sambhal/how-to-start-retail-franchise-in-sambhal",
    siteName: "The Buyzaar Mart",
    images: [
      {
        url: "https://www.thebuyzaarmart.com/images/buyzaar-logo.png",
        width: 1200,
        height: 630,
        alt: "How to Start a Retail Franchise in Sambhal | The Buyzaar Mart",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Start a Retail Franchise in Sambhal | The Buyzaar Mart",
    description:
      "Planning to start a retail franchise in Sambhal? Learn how The Buyzaar Mart helps you launch a branded FMCG retail store with formats, models, support, total investment and a simple process.",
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