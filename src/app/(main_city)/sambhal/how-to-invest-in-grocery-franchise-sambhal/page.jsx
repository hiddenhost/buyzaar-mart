import React from "react";
import Banner from "./Banner";
import Content from "./Content";
import Services from "@/app/components/Services";


export const metadata = {
  title: "How to Invest in a Grocery Franchise in Sambhal | The Buyzaar Mart",
  description:
    "Learn how to invest in a grocery franchise in Sambhal with The Buyzaar Mart. Understand FOCM and FOCO models, total investment, margins, risks, documents and the step-by-step process to begin.",
  keywords: [
    "how to invest in grocery franchise sambhal",
    "grocery franchise investment sambhal",
    "invest in grocery franchise",
    "buyzaar mart grocery franchise investment",
    "grocery franchise in sambhal",
    "grocery store franchise investment",
    "FOCO franchise investment",
    "FOCM franchise investment",
    "passive investment franchise",
    "franchise investment uttar pradesh",
    "mini mart investment",
    "super mart franchise",
    "hyper mart franchise",
    "grocery franchise margin 18 to 20 percent",
    "organised grocery retail investment",
    "franchise agreement and KYC",
    "low risk franchise investment",
    "neighbourhood grocery franchise",
    "grocery franchise returns",
    "franchise investment guide",
    "retail investment sambhal",
    "grocery franchise enquiry",
  ],
  alternates: {
    canonical:
      "https://www.thebuyzaarmart.com/sambhal/how-to-invest-in-grocery-franchise-sambhal",
  },
  openGraph: {
    title: "How to Invest in a Grocery Franchise in Sambhal | The Buyzaar Mart",
    description:
      "Learn how to invest in a grocery franchise in Sambhal with The Buyzaar Mart. Understand FOCM and FOCO models, total investment, margins, risks, documents and the step-by-step process to begin.",
    url: "https://www.thebuyzaarmart.com/sambhal/how-to-invest-in-grocery-franchise-sambhal",
    siteName: "The Buyzaar Mart",
    images: [
      {
        url: "https://www.thebuyzaarmart.com/images/buyzaar-logo.png",
        width: 1200,
        height: 630,
        alt: "How to Invest in a Grocery Franchise in Sambhal | The Buyzaar Mart",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Invest in a Grocery Franchise in Sambhal | The Buyzaar Mart",
    description:
      "Learn how to invest in a grocery franchise in Sambhal with The Buyzaar Mart. Understand FOCM and FOCO models, total investment, margins, risks, documents and the step-by-step process to begin.",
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