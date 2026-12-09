import React from "react";
import Banner from "./Banner";
import Content from "./Content";
import Services from "@/app/components/Services";


export const metadata = {
  title: "How to Open a Retail Store Franchise in Sambhal | The Buyzaar Mart",
  description:
    "Learn how to open a retail store franchise in Sambhal with The Buyzaar Mart. See store sizes, total investment from ₹18.5 lakh, what's included, licences, setup steps and how to apply.",
  keywords: [
    "how to open a retail store franchise in sambhal",
    "retail store franchise in sambhal",
    "retail franchise sambhal",
    "open retail store in sambhal",
    "buyzaar mart retail franchise",
    "retail store franchise from 18.5 lakh",
    "mini mart franchise",
    "super mart franchise",
    "hyper mart franchise",
    "FMCG retail store franchise",
    "organised retail franchise uttar pradesh",
    "retail store setup",
    "POS billing retail store",
    "FSSAI licence retail store",
    "retail franchise payback period",
    "dedicated account manager franchise",
    "1000 products retail store",
    "neighbourhood retail franchise",
    "retail merchandising tips",
    "retail franchise enquiry",
    "small town retail franchise",
    "best retail franchise in sambhal",
  ],
  alternates: {
    canonical:
      "https://www.thebuyzaarmart.com/sambhal/how-to-open-a-retail-store-franchise-in-sambhal",
  },
  openGraph: {
    title: "How to Open a Retail Store Franchise in Sambhal | The Buyzaar Mart",
    description:
      "Learn how to open a retail store franchise in Sambhal with The Buyzaar Mart. See store sizes, total investment from ₹18.5 lakh, what's included, licences, setup steps and how to apply.",
    url: "https://www.thebuyzaarmart.com/sambhal/how-to-open-a-retail-store-franchise-in-sambhal",
    siteName: "The Buyzaar Mart",
    images: [
      {
        url: "https://www.thebuyzaarmart.com/images/buyzaar-logo.png",
        width: 1200,
        height: 630,
        alt: "How to Open a Retail Store Franchise in Sambhal | The Buyzaar Mart",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Open a Retail Store Franchise in Sambhal | The Buyzaar Mart",
    description:
      "Learn how to open a retail store franchise in Sambhal with The Buyzaar Mart. See store sizes, total investment from ₹18.5 lakh, what's included, licences, setup steps and how to apply.",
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