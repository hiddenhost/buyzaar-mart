import React from "react";
import Banner from "./Banner";
import Content from "./Content";
import Services from "@/app/components/Services";

export const metadata = {
  title: "How to Get a Grocery Franchise in Sambhal | The Buyzaar Mart",
  description:
    "Want to get a grocery franchise in Sambhal? See who can apply, store sizes, total investment from ₹18.5 lakh, what's included, documents and the step-by-step process with The Buyzaar Mart.",
  keywords: [
    "how to get grocery franchise in sambhal",
    "grocery franchise in sambhal",
    "get grocery franchise sambhal",
    "apply for grocery franchise",
    "buyzaar mart grocery franchise",
    "grocery franchise eligibility",
    "grocery franchise from 18.5 lakh",
    "mini mart franchise",
    "super mart franchise",
    "hyper mart franchise",
    "grocery franchise application process",
    "grocery franchise documents",
    "grocery franchise investment calculator",
    "FSSAI GST grocery store",
    "grocery franchise payback period",
    "dedicated account manager franchise",
    "1000 products grocery store",
    "neighbourhood grocery franchise",
    "organised grocery retail",
    "grocery franchise uttar pradesh",
    "franchise enquiry grocery",
    "best grocery franchise to get in sambhal",
  ],
  alternates: {
    canonical:
      "https://www.thebuyzaarmart.com/sambhal/how-to-get-grocery-franchise-in-sambhal",
  },
  openGraph: {
    title: "How to Get a Grocery Franchise in Sambhal | The Buyzaar Mart",
    description:
      "Want to get a grocery franchise in Sambhal? See who can apply, store sizes, total investment from ₹18.5 lakh, what's included, documents and the step-by-step process with The Buyzaar Mart.",
    url: "https://www.thebuyzaarmart.com/sambhal/how-to-get-grocery-franchise-in-sambhal",
    siteName: "The Buyzaar Mart",
    images: [
      {
        url: "https://www.thebuyzaarmart.com/images/buyzaar-logo.png",
        width: 1200,
        height: 630,
        alt: "How to Get a Grocery Franchise in Sambhal | The Buyzaar Mart",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Get a Grocery Franchise in Sambhal | The Buyzaar Mart",
    description:
      "Want to get a grocery franchise in Sambhal? See who can apply, store sizes, total investment from ₹18.5 lakh, what's included, documents and the step-by-step process with The Buyzaar Mart.",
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