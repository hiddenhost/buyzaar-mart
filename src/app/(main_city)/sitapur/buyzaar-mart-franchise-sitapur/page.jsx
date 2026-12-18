import React from "react";
import Banner from "./Banner";
import Content from "./Content";
import Services from "@/app/components/Services";


export const metadata = {
  title: "Buyzaar Mart FOCO Franchise Sitapur | Company-Run Store",
  description:
    "Explore the Buyzaar Mart FOCO franchise in Sitapur: 2,000 sq ft store, company-operated model, 10% revenue share, 10-year term and how to start.",
  keywords: [
    "buyzaar mart FOCO franchise Sitapur",
    "FOCO franchise Sitapur",
    "FOCO model Sitapur",
    "Franchise Owned Company Operated",
    "Buyzaar Mart FOCO model",
    "FOCO mart franchise Sitapur",
    "FOCO supermarket franchise",
    "FOCO franchise opportunity Sitapur",
    "company operated franchise Sitapur",
    "passive income franchise Sitapur",
    "supermarket franchise in Sitapur",
    "grocery franchise in Sitapur",
    "mart franchise Sitapur",
    "retail franchise Sitapur",
    "franchise investment Sitapur",
    "revenue share franchise India",
    "2000 sq ft supermarket franchise",
    "Buyzaar Mart franchise Sitapur",
    "franchise business Sitapur",
    "FOCO franchise Uttar Pradesh",
    "supermarket franchise Biswan",
    "grocery franchise Mahmudabad",
  ],
  alternates: {
    canonical:
      "https://www.thebuyzaarmart.com/sitapur/buyzaar-mart-foco-franchise-sitapur",
  },
  openGraph: {
    title: "Buyzaar Mart FOCO Franchise Sitapur | Company-Run Store",
    description:
      "Explore the Buyzaar Mart FOCO franchise in Sitapur: 2,000 sq ft store, company-operated model, 10% revenue share, 10-year term and how to start.",
    url: "https://www.thebuyzaarmart.com/sitapur/buyzaar-mart-foco-franchise-sitapur",
    siteName: "The Buyzaar Mart",
    images: [
      {
        url: "https://www.thebuyzaarmart.com/images/buyzaar-logo.png",
        width: 1200,
        height: 630,
        alt: "Buyzaar Mart FOCO Franchise Sitapur | Company-Run Store",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Buyzaar Mart FOCO Franchise Sitapur | Company-Run Store",
    description:
      "Explore the Buyzaar Mart FOCO franchise in Sitapur: 2,000 sq ft store, company-operated model, 10% revenue share, 10-year term and how to start.",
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