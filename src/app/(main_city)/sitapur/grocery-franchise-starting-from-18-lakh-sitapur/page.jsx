import React from "react";
import Banner from "./Banner";
import Content from "./Content";
import Services from "@/app/components/Services";


export const metadata = {
  title: "Grocery Franchise From 18 Lakh in Sitapur? Check Cost",
  description:
    "Searching for a grocery franchise from 18 lakh in Sitapur? The Buyzaar Mart now starts at about ₹18.5 lakh. Check space, models and how to apply.",
  keywords: [
    "grocery franchise starting from 18 lakh Sitapur",
    "grocery franchise under 18 lakh Sitapur",
    "grocery franchise 18.5 lakh",
    "grocery franchise in Sitapur",
    "grocery franchise cost Sitapur",
    "grocery franchise investment Sitapur",
    "The Buyzaar Mart Sitapur",
    "Buyzaar Mart franchise cost",
    "mart franchise 18.5 lakh Sitapur",
    "supermarket franchise under 20 lakh",
    "mini mart franchise Sitapur",
    "mini mart franchise cost",
    "low investment grocery franchise Sitapur",
    "affordable supermarket franchise Sitapur",
    "grocery store franchise Sitapur",
    "retail franchise investment Sitapur",
    "mart franchise in Sitapur",
    "grocery business in Sitapur",
    "franchise business under 20 lakh Sitapur",
    "grocery franchise 18.5 lakh",
    "apply for grocery franchise Sitapur",
    "grocery franchise in Uttar Pradesh",
  ],
  alternates: {
    canonical:
      "https://www.thebuyzaarmart.com/sitapur/grocery-franchise-starting-from-18-lakh-sitapur",
  },
  openGraph: {
    title: "Grocery Franchise From 18 Lakh in Sitapur? Check Cost",
    description:
      "Searching for a grocery franchise from 18 lakh in Sitapur? The Buyzaar Mart now starts at about ₹18.5 lakh. Check space, models and how to apply.",
    url: "https://www.thebuyzaarmart.com/sitapur/grocery-franchise-starting-from-18-lakh-sitapur",
    siteName: "The Buyzaar Mart",
    images: [
      {
        url: "https://www.thebuyzaarmart.com/images/buyzaar-logo.png",
        width: 1200,
        height: 630,
        alt: "Grocery Franchise From 18 Lakh in Sitapur? Check Cost",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Grocery Franchise From 18 Lakh in Sitapur? Check Cost",
    description:
      "Searching for a grocery franchise from 18 lakh in Sitapur? The Buyzaar Mart now starts at about ₹18.5 lakh. Check space, models and how to apply.",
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