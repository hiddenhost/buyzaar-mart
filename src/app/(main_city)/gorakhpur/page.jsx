import React from "react";
import Content from "./Content";


export const metadata = {


  // TITLE — Primary keyword first, brand at end
  title: "Supermarket Franchise in Bulandshahr | Buyzaar Mart",


  // DESCRIPTION — Keyword + USP + CTA + urgency
  description:
    "Own a Buyzaar Mart franchise in Bulandshahr from ₹18,50,000. Earn ₹20–35L/month in a fast-growing NCR market. Full support included. Limited slots — apply now!",


  keywords: [
    "supermarket franchise in Bulandshahr",
    "franchise opportunity in Bulandshahr",
    "grocery store franchise Bulandshahr",
    "Buyzaar Mart franchise Bulandshahr",
    "Buyzaar Mart dealership Bulandshahr",
    "franchise investment Bulandshahr",
    "supermarket franchise cost Bulandshahr",
    "best franchise to buy in Bulandshahr",
    "profitable business opportunity Bulandshahr",
    "supermarket franchise Civil Lines Bulandshahr",
    "grocery franchise Khurja",
    "retail franchise Sikandrabad",
    "franchise business Siana",
    "supermarket franchise Anupshahr",
    "supermarket franchise Jahangirabad",
    "grocery franchise Kala Aam Bulandshahr",
    "retail franchise opportunity Uttar Pradesh NCR",
    "franchise business Bulandshahr NCR",
    "FOCM franchise Bulandshahr",
    "FOCO franchise Bulandshahr",
    "passive franchise investment Bulandshahr",
  ],


  alternates: {
    canonical: "https://www.thebuyzaarmart.com/cities/bulandshahr",
  },


  openGraph: {
    title: "Franchise in Bulandshahr | Buyzaar Mart Supermarket",
    description:
      "Start a supermarket business in Bulandshahr, Khurja or Sikandrabad from ₹15.25L. Earn up to ₹35L/month with Buyzaar Mart. Apply today.",
    url: "https://www.thebuyzaarmart.com/cities/bulandshahr",
    siteName: "The Buyzaar Mart",
    images: [
      {
        url: "https://www.thebuyzaarmart.com/images/buyzaar-logo.png",
        width: 1200,
        height: 630,
        alt: "Buyzaar Mart Supermarket Franchise Opportunity in Bulandshahr",
      },
    ],
    locale: "en_IN",
    type: "website",
  },


  twitter: {
    card: "summary_large_image",
    title: "Supermarket Franchise in Bulandshahr | Buyzaar Mart",
    description:
      "Own a Buyzaar Mart supermarket franchise in Bulandshahr from ₹15.25L. Fast-growing NCR market. Full training + ops support. Limited slots open.",
    images: ["https://www.thebuyzaarmart.com/images/buyzaar-logo.png"],
  },


  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
    },
  },


  icons: {
    icon: "/images/buyzaar-logo.png",
  },
};


export default function Page() {
  return <Content />;
}