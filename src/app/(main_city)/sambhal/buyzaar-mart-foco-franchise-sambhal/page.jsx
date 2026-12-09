import React from "react";
import Banner from "./Banner";
import Content from "./Content";
import Services from "@/app/components/Services";

export const metadata = {
  title:
    "Buyzaar Mart FOCO Franchise in Sambhal | Company-Operated Store",
  description:
    "Explore the Buyzaar Mart FOCO franchise in Sambhal. Understand how Franchise Owned Company Operated works, who it suits, total investment from ₹18.5 lakh, returns structure, process and how to apply.",
  keywords: [
    "buyzaar mart foco franchise sambhal",
    "foco franchise sambhal",
    "franchise owned company operated",
    "foco model franchise",
    "foco retail store sambhal",
    "company operated grocery franchise",
    "passive investment franchise sambhal",
    "passive income grocery franchise",
    "buyzaar mart franchise sambhal",
    "grocery franchise in sambhal",
    "supermarket franchise in sambhal",
    "foco vs focm",
    "focm franchise",
    "mini mart foco franchise",
    "super mart foco franchise",
    "hyper mart foco franchise",
    "franchise from 18.5 lakh",
    "franchise investment sambhal",
    "hands-off franchise investment",
    "grocery franchise uttar pradesh",
    "foco franchise enquiry",
    "best passive franchise in sambhal",
  ],
  alternates: {
    canonical:
      "https://www.thebuyzaarmart.com/sambhal/buyzaar-mart-foco-franchise-sambhal",
  },
  openGraph: {
    title:
      "Buyzaar Mart FOCO Franchise in Sambhal | Company-Operated Store",
    description:
      "Explore the Buyzaar Mart FOCO franchise in Sambhal. Understand how Franchise Owned Company Operated works, who it suits, total investment from ₹18.5 lakh, returns structure, process and how to apply.",
    url:
      "https://www.thebuyzaarmart.com/sambhal/buyzaar-mart-foco-franchise-sambhal",
    siteName: "The Buyzaar Mart",
    images: [
      {
        url: "https://www.thebuyzaarmart.com/images/buyzaar-logo.png",
        width: 1200,
        height: 630,
        alt:
          "Buyzaar Mart FOCO Franchise in Sambhal | Company-Operated Store",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Buyzaar Mart FOCO Franchise in Sambhal | Company-Operated Store",
    description:
      "Explore the Buyzaar Mart FOCO franchise in Sambhal. Understand how Franchise Owned Company Operated works, who it suits, total investment from ₹18.5 lakh, returns structure, process and how to apply.",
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