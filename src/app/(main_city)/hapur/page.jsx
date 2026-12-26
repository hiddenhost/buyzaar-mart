import React from "react";
import Content from "./Content";


export const metadata = {


  title: "Supermarket Franchise in Hapur | Buyzaar Mart",


  description:
    "Own a Buyzaar Mart franchise in Hapur from ₹18,50,000. Earn ₹20–35L/month in a fast-growing NCR market. Full support included. Limited slots — apply now!",


  keywords: [
    "supermarket franchise in Hapur",
    "franchise opportunity in Hapur",
    "grocery store franchise Hapur",
    "Buyzaar Mart franchise Hapur",
    "Buyzaar Mart dealership Hapur",
    "franchise investment Hapur",
    "supermarket franchise cost Hapur",
    "best franchise to buy in Hapur",
    "profitable business opportunity Hapur",
    "supermarket franchise Delhi Road Hapur",
    "grocery franchise Garh Road Hapur",
    "retail franchise Pilkhuwa",
    "franchise business Garhmukteshwar",
    "supermarket franchise Dhaulana",
    "supermarket franchise Simbhaoli",
    "grocery franchise Babugarh",
    "retail franchise opportunity Uttar Pradesh NCR",
    "franchise business Hapur NCR",
    "FOCM franchise Hapur",
    "FOCO franchise Hapur",
    "passive franchise investment Hapur",
  ],


  alternates: {
    canonical: "https://www.thebuyzaarmart.com/cities/hapur",
  },


  openGraph: {
    title: "Franchise in Hapur | Buyzaar Mart Supermarket",
    description:
      "Start a supermarket business in Hapur, Pilkhuwa or Garhmukteshwar from ₹15.25L. Earn up to ₹35L/month with Buyzaar Mart. Apply today.",
    url: "https://www.thebuyzaarmart.com/cities/hapur",
    siteName: "The Buyzaar Mart",
    images: [
      {
        url: "https://www.thebuyzaarmart.com/images/buyzaar-logo.png",
        width: 1200,
        height: 630,
        alt: "Buyzaar Mart Supermarket Franchise Opportunity in Hapur",
      },
    ],
    locale: "en_IN",
    type: "website",
  },


  twitter: {
    card: "summary_large_image",
    title: "Supermarket Franchise in Hapur | Buyzaar Mart",
    description:
      "Own a Buyzaar Mart supermarket franchise in Hapur from ₹15.25L. Fast-growing NCR market. Full training + ops support. Limited slots open.",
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