import React from "react";
import Banner from "./Banner";
import Content from "./Content";
import Services from "@/app/components/Services";

export const metadata = {
  title: "Mart Franchise Above ₹18.5 lakh in Sambhal | The Buyzaar Mart",
  description:
    "Planning a mart franchise above ₹18.5 lakh in Sambhal? Compare Mini, Super and Hyper Mart totals from ₹18.5 lakh, see what's included, payback estimate, licences and how to apply with The Buyzaar Mart.",
  keywords: [
    "mart franchise above ₹18.5 lakh sambhal",
    "mart franchise in sambhal",
    "mart franchise above ₹18.5 lakh",
    "mart franchise investment sambhal",
    "buyzaar mart franchise",
    "mini mart franchise sambhal",
    "super mart franchise sambhal",
    "hyper mart franchise sambhal",
    "mart franchise from 18.5 lakh",
    "mart franchise 20 lakh to 50 lakh",
    "mart franchise 1 crore",
    "large format mart franchise",
    "mart franchise payback period",
    "mart franchise investment calculator",
    "supermarket franchise uttar pradesh",
    "organised retail franchise",
    "dedicated account manager franchise",
    "1000 products mart",
    "POS billing mart",
    "mart franchise enquiry",
    "neighbourhood mart franchise",
    "best mart franchise in sambhal",
  ],
  alternates: {
    canonical:
      "https://www.thebuyzaarmart.com/sambhal/mart-franchise-above-15-lakh-sambhal",
  },
  openGraph: {
    title: "Mart Franchise Above ₹18.5 lakh in Sambhal | The Buyzaar Mart",
    description:
      "Planning a mart franchise above ₹18.5 lakh in Sambhal? Compare Mini, Super and Hyper Mart totals from ₹18.5 lakh, see what's included, payback estimate, licences and how to apply with The Buyzaar Mart.",
    url: "https://www.thebuyzaarmart.com/sambhal/mart-franchise-above-15-lakh-sambhal",
    siteName: "The Buyzaar Mart",
    images: [
      {
        url: "https://www.thebuyzaarmart.com/images/buyzaar-logo.png",
        width: 1200,
        height: 630,
        alt: "Mart Franchise Above ₹18.5 lakh in Sambhal | The Buyzaar Mart",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mart Franchise Above ₹18.5 lakh in Sambhal | The Buyzaar Mart",
    description:
      "Planning a mart franchise above ₹18.5 lakh in Sambhal? Compare Mini, Super and Hyper Mart totals from ₹18.5 lakh, see what's included, payback estimate, licences and how to apply with The Buyzaar Mart.",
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