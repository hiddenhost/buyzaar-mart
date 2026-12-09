import React from "react";
import Banner from "./Banner";
import Content from "./Content";
import Services from "@/app/components/Services";

export const metadata = {
  title: "Retail Franchise Investment in Sambhal | The Buyzaar Mart",
  description:
    "Planning a retail franchise investment in Sambhal? See total investment from ₹18.5 lakh, format ranges, what's included, payback estimate, risks to check and how to invest with The Buyzaar Mart.",
  keywords: [
    "retail franchise investment sambhal",
    "retail franchise investment",
    "retail franchise in sambhal",
    "invest in retail franchise",
    "buyzaar mart retail franchise",
    "retail franchise from 18.5 lakh",
    "mini mart investment",
    "super mart investment",
    "hyper mart investment",
    "retail franchise payback period",
    "retail franchise returns",
    "retail franchise risks",
    "retail franchise due diligence",
    "retail franchise investment calculator",
    "FMCG retail franchise investment",
    "organised retail investment",
    "small town retail investment",
    "retail franchise uttar pradesh",
    "dedicated account manager franchise",
    "1000 products retail store",
    "POS billing retail store",
    "retail franchise enquiry",
  ],
  alternates: {
    canonical:
      "https://www.thebuyzaarmart.com/sambhal/retail-franchise-investment-sambhal",
  },
  openGraph: {
    title: "Retail Franchise Investment in Sambhal | The Buyzaar Mart",
    description:
      "Planning a retail franchise investment in Sambhal? See total investment from ₹18.5 lakh, format ranges, what's included, payback estimate, risks to check and how to invest with The Buyzaar Mart.",
    url: "https://www.thebuyzaarmart.com/sambhal/retail-franchise-investment-sambhal",
    siteName: "The Buyzaar Mart",
    images: [
      {
        url: "https://www.thebuyzaarmart.com/images/buyzaar-logo.png",
        width: 1200,
        height: 630,
        alt: "Retail Franchise Investment in Sambhal | The Buyzaar Mart",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Retail Franchise Investment in Sambhal | The Buyzaar Mart",
    description:
      "Planning a retail franchise investment in Sambhal? See total investment from ₹18.5 lakh, format ranges, what's included, payback estimate, risks to check and how to invest with The Buyzaar Mart.",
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