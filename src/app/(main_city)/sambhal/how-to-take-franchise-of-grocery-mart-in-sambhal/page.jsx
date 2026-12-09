import React from "react";
import Banner from "./Banner";
import Content from "./Content";
import Services from "@/app/components/Services";

export const metadata = {
  title: "How to Take a Grocery Mart Franchise in Sambhal | The Buyzaar Mart",
  description:
    "Thinking of taking a grocery mart franchise in Sambhal? See store sizes, total investment from ₹18.5 lakh, what's included, questions to ask, documents and the step-by-step process with The Buyzaar Mart.",
  keywords: [
    "how to take franchise of grocery mart in sambhal",
    "grocery mart franchise in sambhal",
    "take grocery mart franchise",
    "grocery mart franchise sambhal",
    "buyzaar mart franchise",
    "grocery mart franchise from 18.5 lakh",
    "mini mart franchise",
    "super mart franchise",
    "hyper mart franchise",
    "grocery mart investment calculator",
    "grocery mart franchise payback",
    "grocery mart franchise agreement",
    "grocery mart franchise documents",
    "FSSAI GST grocery mart",
    "dedicated account manager franchise",
    "1000 products grocery mart",
    "POS billing grocery mart",
    "neighbourhood grocery mart",
    "organised grocery retail",
    "grocery franchise uttar pradesh",
    "franchise enquiry grocery mart",
    "best grocery mart franchise in sambhal",
  ],
  alternates: {
    canonical:
      "https://www.thebuyzaarmart.com/sambhal/how-to-take-franchise-of-grocery-mart-in-sambhal",
  },
  openGraph: {
    title: "How to Take a Grocery Mart Franchise in Sambhal | The Buyzaar Mart",
    description:
      "Thinking of taking a grocery mart franchise in Sambhal? See store sizes, total investment from ₹18.5 lakh, what's included, questions to ask, documents and the step-by-step process with The Buyzaar Mart.",
    url: "https://www.thebuyzaarmart.com/sambhal/how-to-take-franchise-of-grocery-mart-in-sambhal",
    siteName: "The Buyzaar Mart",
    images: [
      {
        url: "https://www.thebuyzaarmart.com/images/buyzaar-logo.png",
        width: 1200,
        height: 630,
        alt: "How to Take a Grocery Mart Franchise in Sambhal | The Buyzaar Mart",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Take a Grocery Mart Franchise in Sambhal | The Buyzaar Mart",
    description:
      "Thinking of taking a grocery mart franchise in Sambhal? See store sizes, total investment from ₹18.5 lakh, what's included, questions to ask, documents and the step-by-step process with The Buyzaar Mart.",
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