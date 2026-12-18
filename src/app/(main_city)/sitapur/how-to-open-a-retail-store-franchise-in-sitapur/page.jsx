import React from "react";
import Banner from "./Banner";
import Content from "./Content";
import Services from "@/app/components/Services";


export const metadata = {
  title: "How to Open a Retail Store Franchise in Sitapur",
  description:
    "Learn how to open a retail store franchise in Sitapur with The Buyzaar Mart. Compare models, store sizes, total investment and application steps.",
  keywords: [
    "how to open a retail store franchise in Sitapur",
    "retail store franchise in Sitapur",
    "retail franchise Sitapur",
    "retail franchise in Sitapur",
    "The Buyzaar Mart Sitapur",
    "Buyzaar Mart franchise",
    "retail business in Sitapur",
    "open retail store in Sitapur",
    "grocery retail franchise Sitapur",
    "retail franchise investment Sitapur",
    "best retail franchise in Sitapur",
    "mart franchise in Sitapur",
    "supermarket franchise in Sitapur",
    "mini mart franchise Sitapur",
    "convert kirana store into supermarket Sitapur",
    "FOCM retail franchise Sitapur",
    "FOCO retail franchise Sitapur",
    "become retail partner in Sitapur",
    "apply for retail franchise Sitapur",
    "retail business opportunity Sitapur",
    "organised retail franchise Sitapur",
    "retail franchise in Uttar Pradesh",
  ],
  alternates: {
    canonical:
      "https://www.thebuyzaarmart.com/sitapur/how-to-open-a-retail-store-franchise-in-sitapur",
  },
  openGraph: {
    title: "How to Open a Retail Store Franchise in Sitapur",
    description:
      "Learn how to open a retail store franchise in Sitapur with The Buyzaar Mart. Compare models, store sizes, total investment and application steps.",
    url: "https://www.thebuyzaarmart.com/sitapur/how-to-open-a-retail-store-franchise-in-sitapur",
    siteName: "The Buyzaar Mart",
    images: [
      {
        url: "https://www.thebuyzaarmart.com/images/buyzaar-logo.png",
        width: 1200,
        height: 630,
        alt: "How to Open a Retail Store Franchise in Sitapur",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Open a Retail Store Franchise in Sitapur",
    description:
      "Learn how to open a retail store franchise in Sitapur with The Buyzaar Mart. Compare models, store sizes, total investment and application steps.",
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