import React from "react";
import Banner from "./Banner";
import Content from "./Content";
import Services from "@/app/components/Services";

export const metadata = {
  title:
    "Mart Franchise Starting Around ₹18.5 Lakh in Sambhal | The Buyzaar Mart",
  description:
    "Searching for a mart franchise starting ₹18.5 lakh in Sambhal? See today's starting total of about ₹18.5 lakh, what changes the cost, formats, inclusions, payback estimate and how to apply with The Buyzaar Mart.",
  keywords: [
    "mart franchise starting ₹18.5 lakh sambhal",
    "mart franchise in sambhal",
    "mart franchise starting from 18.5 lakh",
    "entry level mart franchise",
    "low investment mart franchise",
    "affordable mart franchise sambhal",
    "buyzaar mart franchise",
    "mini mart franchise sambhal",
    "mart franchise starting cost",
    "mart franchise cost sambhal",
    "mart franchise budget",
    "mart franchise investment calculator",
    "mart franchise payback period",
    "small budget mart franchise",
    "neighbourhood mart franchise",
    "organised retail franchise uttar pradesh",
    "mart franchise 600 sq ft",
    "dedicated account manager franchise",
    "1000 products mart",
    "POS billing mart",
    "mart franchise enquiry",
    "best mart franchise in sambhal",
  ],
  alternates: {
    canonical:
      "https://www.thebuyzaarmart.com/sambhal/mart-franchise-starting-15-lakh-sambhal",
  },
  openGraph: {
    title:
      "Mart Franchise Starting Around ₹18.5 Lakh in Sambhal | The Buyzaar Mart",
    description:
      "Searching for a mart franchise starting ₹18.5 lakh in Sambhal? See today's starting total of about ₹18.5 lakh, what changes the cost, formats, inclusions, payback estimate and how to apply with The Buyzaar Mart.",
    url: "https://www.thebuyzaarmart.com/sambhal/mart-franchise-starting-15-lakh-sambhal",
    siteName: "The Buyzaar Mart",
    images: [
      {
        url: "https://www.thebuyzaarmart.com/images/buyzaar-logo.png",
        width: 1200,
        height: 630,
        alt:
          "Mart Franchise Starting Around ₹18.5 Lakh in Sambhal | The Buyzaar Mart",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Mart Franchise Starting Around ₹18.5 Lakh in Sambhal | The Buyzaar Mart",
    description:
      "Searching for a mart franchise starting ₹18.5 lakh in Sambhal? See today's starting total of about ₹18.5 lakh, what changes the cost, formats, inclusions, payback estimate and how to apply with The Buyzaar Mart.",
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