import React from "react";
import Banner from "./Banner";
import Content from "./Content";
import Services from "@/app/components/Services";


export const metadata = {
  title: "How to Open a Grocery Franchise in Sitapur | Step-by-Step",
  description:
    "How to open a grocery franchise in Sitapur: choose a model and shop, plan stock and shelves, apply, get approved and launch with Buyzaar Mart.",
  keywords: [
    "how to open grocery franchise in Sitapur",
    "how to open a grocery store in Sitapur",
    "grocery franchise in Sitapur",
    "Buyzaar Mart franchise Sitapur",
    "open grocery franchise Sitapur",
    "how to start grocery franchise Sitapur",
    "grocery store franchise Sitapur",
    "supermarket franchise in Sitapur",
    "mart franchise in Sitapur",
    "retail franchise Sitapur",
    "grocery business Sitapur",
    "mini mart franchise Sitapur",
    "super mart franchise Sitapur",
    "FOCM franchise Sitapur",
    "FOCO franchise Sitapur",
    "kirana store franchise Sitapur",
    "FMCG store franchise Sitapur",
    "grocery franchise opportunity Sitapur",
    "grocery franchise Uttar Pradesh",
    "grocery franchise Biswan",
    "grocery franchise Laharpur",
    "grocery franchise Mahmudabad",
  ],
  alternates: {
    canonical:
      "https://www.thebuyzaarmart.com/sitapur/how-to-open-grocery-franchise-in-sitapur",
  },
  openGraph: {
    title: "How to Open a Grocery Franchise in Sitapur | Step-by-Step",
    description:
      "How to open a grocery franchise in Sitapur: choose a model and shop, plan stock and shelves, apply, get approved and launch with Buyzaar Mart.",
    url: "https://www.thebuyzaarmart.com/sitapur/how-to-open-grocery-franchise-in-sitapur",
    siteName: "The Buyzaar Mart",
    images: [
      {
        url: "https://www.thebuyzaarmart.com/images/buyzaar-logo.png",
        width: 1200,
        height: 630,
        alt: "How to Open a Grocery Franchise in Sitapur | Step-by-Step",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Open a Grocery Franchise in Sitapur | Step-by-Step",
    description:
      "How to open a grocery franchise in Sitapur: choose a model and shop, plan stock and shelves, apply, get approved and launch with Buyzaar Mart.",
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