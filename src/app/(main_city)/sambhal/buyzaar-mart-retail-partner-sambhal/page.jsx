import React from "react";
import Banner from "./Banner";
import Content from "./Content";
import Services from "@/app/components/Services";

export const metadata = {
  title: "Buyzaar Mart Retail Partner in Sambhal | Franchise Partnership",
  description:
    "Become a Buyzaar Mart retail partner in Sambhal. Understand the partnership roles, FOCM model, store formats, total investment from ₹18.5 lakh, support, documents and how to apply today.",
  keywords: [
    "buyzaar mart retail partner sambhal",
    "retail partner in sambhal",
    "become retail partner buyzaar mart",
    "buyzaar mart franchise sambhal",
    "retail partnership opportunity sambhal",
    "grocery retail partner",
    "supermarket retail partner",
    "franchise partner sambhal",
    "FOCM retail partner",
    "franchise owned company managed",
    "mini mart partner",
    "super mart partner",
    "hyper mart partner",
    "retail partner investment",
    "retail partner from 18.5 lakh",
    "retail partner payback period",
    "neighbourhood retail partner",
    "organised retail partnership",
    "retail partner uttar pradesh",
    "retail partner documents",
    "retail partner inquiry form",
    "best retail partner opportunity in sambhal",
  ],
  alternates: {
    canonical:
      "https://www.thebuyzaarmart.com/sambhal/buyzaar-mart-retail-partner-sambhal",
  },
  openGraph: {
    title: "Buyzaar Mart Retail Partner in Sambhal | Franchise Partnership",
    description:
      "Become a Buyzaar Mart retail partner in Sambhal. Understand the partnership roles, FOCM model, store formats, total investment from ₹18.5 lakh, support, documents and how to apply today.",
    url:
      "https://www.thebuyzaarmart.com/sambhal/buyzaar-mart-retail-partner-in-sambhal",
    siteName: "The Buyzaar Mart",
    images: [
      {
        url: "https://www.thebuyzaarmart.com/images/buyzaar-logo.png",
        width: 1200,
        height: 630,
        alt: "Buyzaar Mart Retail Partner in Sambhal | Franchise Partnership",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Buyzaar Mart Retail Partner in Sambhal | Franchise Partnership",
    description:
      "Become a Buyzaar Mart retail partner in Sambhal. Understand the partnership roles, FOCM model, store formats, total investment from ₹18.5 lakh, support, documents and how to apply today.",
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