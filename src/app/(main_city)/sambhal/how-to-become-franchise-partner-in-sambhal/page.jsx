import React from "react";
import Banner from "./Banner";
import Content from "./Content";
import Services from "@/app/components/Services";


export const metadata = {
  title: "How to Become a Franchise Partner in Sambhal | The Buyzaar Mart",
  description:
    "Learn how to become a franchise partner in Sambhal with The Buyzaar Mart. Know eligibility, FOCM and FOCO models, partner duties, total investment, documents and the complete application journey.",
  keywords: [
    "how to become franchise partner in sambhal",
    "franchise partner in sambhal",
    "buyzaar mart franchise partner",
    "become retail partner sambhal",
    "franchise partnership opportunity sambhal",
    "FOCM franchise partner",
    "FOCO franchise partner",
    "franchise owned company operated",
    "franchise owned company managed",
    "passive income franchise sambhal",
    "grocery franchise partner",
    "mart franchise partner",
    "retail partner Uttar Pradesh",
    "franchise eligibility sambhal",
    "franchise application process",
    "franchise KYC and agreement",
    "mini mart partner",
    "super mart partner",
    "hyper mart partner",
    "neighbourhood retail franchise",
    "franchise inquiry form",
    "buyzaar mart franchise contact",
    "franchise business in sambhal",
  ],
  alternates: {
    canonical:
      "https://www.thebuyzaarmart.com/sambhal/how-to-become-franchise-partner-in-sambhal",
  },
  openGraph: {
    title: "How to Become a Franchise Partner in Sambhal | The Buyzaar Mart",
    description:
      "Learn how to become a franchise partner in Sambhal with The Buyzaar Mart. Know eligibility, FOCM and FOCO models, partner duties, total investment, documents and the complete application journey.",
    url: "https://www.thebuyzaarmart.com/sambhal/how-to-become-franchise-partner-in-sambhal",
    siteName: "The Buyzaar Mart",
    images: [
      {
        url: "https://www.thebuyzaarmart.com/images/buyzaar-logo.png",
        width: 1200,
        height: 630,
        alt: "How to Become a Franchise Partner in Sambhal | The Buyzaar Mart",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Become a Franchise Partner in Sambhal | The Buyzaar Mart",
    description:
      "Learn how to become a franchise partner in Sambhal with The Buyzaar Mart. Know eligibility, FOCM and FOCO models, partner duties, total investment, documents and the complete application journey.",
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