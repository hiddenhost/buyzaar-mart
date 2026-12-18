import React from "react";
import Banner from "./Banner";
import Content from "./Content";
import Services from "@/app/components/Services";


export const metadata = {
  title: "How to Start a Grocery Store Franchise in Sitapur",
  description:
    "Learn how to start a grocery store franchise in Sitapur with The Buyzaar Mart: store formats, licences, setup steps, stock planning and launch.",
  keywords: [
    "how to start grocery store franchise Sitapur",
    "grocery store franchise in Sitapur",
    "start grocery store in Sitapur",
    "grocery franchise Sitapur",
    "The Buyzaar Mart Sitapur",
    "Buyzaar Mart franchise",
    "open grocery store in Sitapur",
    "supermarket franchise in Sitapur",
    "mart franchise in Sitapur",
    "retail store franchise Sitapur",
    "mini mart franchise Sitapur",
    "super mart franchise Sitapur",
    "grocery business in Sitapur",
    "grocery store setup Sitapur",
    "grocery store licence Sitapur",
    "FOCM franchise Sitapur",
    "FOCO franchise Sitapur",
    "how to open a supermarket in Sitapur",
    "best grocery franchise in Sitapur",
    "organised retail store Sitapur",
    "grocery franchise in Uttar Pradesh",
    "apply for grocery franchise Sitapur",
  ],
  alternates: {
    canonical:
      "https://www.thebuyzaarmart.com/sitapur/how-to-start-grocery-store-franchise-sitapur",
  },
  openGraph: {
    title: "How to Start a Grocery Store Franchise in Sitapur",
    description:
      "Learn how to start a grocery store franchise in Sitapur with The Buyzaar Mart: store formats, licences, setup steps, stock planning and launch.",
    url: "https://www.thebuyzaarmart.com/sitapur/how-to-start-grocery-store-franchise-sitapur",
    siteName: "The Buyzaar Mart",
    images: [
      {
        url: "https://www.thebuyzaarmart.com/images/buyzaar-logo.png",
        width: 1200,
        height: 630,
        alt: "How to Start a Grocery Store Franchise in Sitapur",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Start a Grocery Store Franchise in Sitapur",
    description:
      "Learn how to start a grocery store franchise in Sitapur with The Buyzaar Mart: store formats, licences, setup steps, stock planning and launch.",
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