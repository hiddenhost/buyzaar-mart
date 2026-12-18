import React from "react";
import Banner from "./Banner";
import Content from "./Content";
import Services from "@/app/components/Services";


export const metadata = {
  title: "Buyzaar Mart FOCM Franchise Sitapur | Own Your Store",
  description:
    "Explore the Buyzaar Mart FOCM franchise in Sitapur: owner and company roles, store formats, 5-year term, total investment and how to apply.",
  keywords: [
    "buyzaar mart FOCM franchise Sitapur",
    "FOCM franchise Sitapur",
    "FOCM model Sitapur",
    "Franchise Owned Company Managed",
    "Buyzaar Mart FOCM model",
    "FOCM mart franchise Sitapur",
    "FOCM supermarket franchise",
    "FOCM franchise opportunity Sitapur",
    "company managed franchise Sitapur",
    "supermarket franchise in Sitapur",
    "grocery franchise in Sitapur",
    "mart franchise Sitapur",
    "retail franchise Sitapur",
    "mini mart franchise Sitapur",
    "super mart franchise Sitapur",
    "hyper mart franchise Sitapur",
    "Buyzaar Mart franchise Sitapur",
    "franchise business Sitapur",
    "FOCM franchise Uttar Pradesh",
    "grocery store franchise Sitapur",
    "supermarket franchise Biswan",
    "mart franchise Mahmudabad",
  ],
  alternates: {
    canonical:
      "https://www.thebuyzaarmart.com/sitapur/buyzaar-mart-focm-franchise-sitapur",
  },
  openGraph: {
    title: "Buyzaar Mart FOCM Franchise Sitapur | Own Your Store",
    description:
      "Explore the Buyzaar Mart FOCM franchise in Sitapur: owner and company roles, store formats, 5-year term, total investment and how to apply.",
    url: "https://www.thebuyzaarmart.com/sitapur/buyzaar-mart-focm-franchise-sitapur",
    siteName: "The Buyzaar Mart",
    images: [
      {
        url: "https://www.thebuyzaarmart.com/images/buyzaar-logo.png",
        width: 1200,
        height: 630,
        alt: "Buyzaar Mart FOCM Franchise Sitapur | Own Your Store",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Buyzaar Mart FOCM Franchise Sitapur | Own Your Store",
    description:
      "Explore the Buyzaar Mart FOCM franchise in Sitapur: owner and company roles, store formats, 5-year term, total investment and how to apply.",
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