import React from "react";
import Banner from "./Banner";
import Content from "./Content";
import Services from "@/app/components/Services";


export const metadata = {
  title: "How to Open a Mart Franchise in Sitapur | Step-by-Step",
  description:
    "Learn how to open a mart franchise in Sitapur: choose a model and shop, get site approval, sign the agreement, set up the store and launch.",
  keywords: [
    "how to open mart franchise in Sitapur",
    "how to open a mart in Sitapur",
    "open mart franchise Sitapur",
    "Buyzaar Mart franchise Sitapur",
    "how to start grocery franchise Sitapur",
    "how to open supermarket franchise Sitapur",
    "mart franchise in Sitapur",
    "grocery franchise in Sitapur",
    "supermarket franchise in Sitapur",
    "retail franchise Sitapur",
    "mini mart franchise Sitapur",
    "super mart franchise Sitapur",
    "FOCM franchise Sitapur",
    "FOCO franchise Sitapur",
    "grocery store setup Sitapur",
    "franchise business Sitapur",
    "start a store in Sitapur",
    "franchise opportunity in Sitapur",
    "grocery franchise Uttar Pradesh",
    "mart franchise Biswan",
    "supermarket franchise Laharpur",
    "grocery franchise Mahmudabad",
  ],
  alternates: {
    canonical:
      "https://www.thebuyzaarmart.com/sitapur/how-to-open-mart-franchise-in-sitapur",
  },
  openGraph: {
    title: "How to Open a Mart Franchise in Sitapur | Step-by-Step",
    description:
      "Learn how to open a mart franchise in Sitapur: choose a model and shop, get site approval, sign the agreement, set up the store and launch.",
    url: "https://www.thebuyzaarmart.com/sitapur/how-to-open-mart-franchise-in-sitapur",
    siteName: "The Buyzaar Mart",
    images: [
      {
        url: "https://www.thebuyzaarmart.com/images/buyzaar-logo.png",
        width: 1200,
        height: 630,
        alt: "How to Open a Mart Franchise in Sitapur | Step-by-Step",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Open a Mart Franchise in Sitapur | Step-by-Step",
    description:
      "Learn how to open a mart franchise in Sitapur: choose a model and shop, get site approval, sign the agreement, set up the store and launch.",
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