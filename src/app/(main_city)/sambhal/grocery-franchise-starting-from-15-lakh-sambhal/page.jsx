import React from "react";
import Banner from "./Banner";
import Content from "./Content";
import Services from "@/app/components/Services";

export const metadata = {
  title:
    "Grocery Franchise in Sambhal Starting Around ₹18.5 Lakh | The Buyzaar Mart",
  description:
    "Looking for a grocery franchise starting from ₹18.5 lakh in Sambhal? See the current Mini Mart starting total of about ₹18.5 lakh, store sizes, what's included, payback estimate and how to apply.",
  keywords: [
    "grocery franchise starting from ₹18.5 lakh sambhal",
    "grocery franchise in sambhal",
    "grocery franchise from 18.5 lakh",
    "low investment grocery franchise",
    "affordable grocery franchise sambhal",
    "buyzaar mart grocery franchise",
    "mini mart franchise sambhal",
    "super mart franchise",
    "hyper mart franchise",
    "grocery franchise cost",
    "grocery franchise budget",
    "grocery franchise investment calculator",
    "grocery franchise payback period",
    "small budget franchise uttar pradesh",
    "grocery store franchise sambhal",
    "best grocery franchise under 20 lakh",
    "dedicated account manager franchise",
    "1000 products grocery store",
    "POS billing grocery store",
    "organised grocery retail",
    "grocery franchise enquiry",
    "neighbourhood grocery franchise",
  ],
  alternates: {
    canonical:
      "https://www.thebuyzaarmart.com/sambhal/grocery-franchise-starting-from-15-lakh-sambhal",
  },
  openGraph: {
    title:
      "Grocery Franchise in Sambhal Starting Around ₹18.5 Lakh | The Buyzaar Mart",
    description:
      "Looking for a grocery franchise starting from ₹18.5 lakh in Sambhal? See the current Mini Mart starting total of about ₹18.5 lakh, store sizes, what's included, payback estimate and how to apply.",
    url: "https://www.thebuyzaarmart.com/sambhal/grocery-franchise-starting-from-15-lakh-sambhal",
    siteName: "The Buyzaar Mart",
    images: [
      {
        url: "https://www.thebuyzaarmart.com/images/buyzaar-logo.png",
        width: 1200,
        height: 630,
        alt:
          "Grocery Franchise in Sambhal Starting Around ₹18.5 Lakh | The Buyzaar Mart",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Grocery Franchise in Sambhal Starting Around ₹18.5 Lakh | The Buyzaar Mart",
    description:
      "Looking for a grocery franchise starting from ₹18.5 lakh in Sambhal? See the current Mini Mart starting total of about ₹18.5 lakh, store sizes, what's included, payback estimate and how to apply.",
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