import React from "react";
import Banner from "./Banner";
import Content from "./Content";
import Services from "@/app/components/Services";


export const metadata = {
  title: "How to Start a Retail Franchise in Sitapur | Guide",
  description:
    "How to start a retail franchise in Sitapur: pick a model and shop, apply with documents, pass the site survey and open your Buyzaar Mart store.",
  keywords: [
    "how to start retail franchise in Sitapur",
    "retail franchise in Sitapur",
    "start retail franchise Sitapur",
    "Buyzaar Mart franchise Sitapur",
    "retail store franchise Sitapur",
    "how to open retail store in Sitapur",
    "grocery franchise in Sitapur",
    "supermarket franchise Sitapur",
    "mart franchise in Sitapur",
    "mini mart franchise Sitapur",
    "super mart franchise Sitapur",
    "FOCM franchise Sitapur",
    "FOCO franchise Sitapur",
    "retail business Sitapur",
    "franchise business Sitapur",
    "franchise opportunity Sitapur",
    "FMCG retail franchise Sitapur",
    "retail franchise Uttar Pradesh",
    "retail franchise Biswan",
    "retail franchise Laharpur",
    "retail franchise Mahmudabad",
    "retail partner Sitapur",
  ],
  alternates: {
    canonical:
      "https://www.thebuyzaarmart.com/sitapur/how-to-start-retail-franchise-in-sitapur",
  },
  openGraph: {
    title: "How to Start a Retail Franchise in Sitapur | Guide",
    description:
      "How to start a retail franchise in Sitapur: pick a model and shop, apply with documents, pass the site survey and open your Buyzaar Mart store.",
    url: "https://www.thebuyzaarmart.com/sitapur/how-to-start-retail-franchise-in-sitapur",
    siteName: "The Buyzaar Mart",
    images: [
      {
        url: "https://www.thebuyzaarmart.com/images/buyzaar-logo.png",
        width: 1200,
        height: 630,
        alt: "How to Start a Retail Franchise in Sitapur | Guide",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Start a Retail Franchise in Sitapur | Guide",
    description:
      "How to start a retail franchise in Sitapur: pick a model and shop, apply with documents, pass the site survey and open your Buyzaar Mart store.",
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