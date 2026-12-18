import React from "react";
import Banner from "./Banner";
import Content from "./Content";
import Services from "@/app/components/Services";


export const metadata = {
  title: "How to Become a Franchise Partner in Sitapur | Guide",
  description:
    "How to become a franchise partner in Sitapur: check eligibility, choose FOCM or FOCO, apply with documents, clear the survey and open with Buyzaar Mart.",
  keywords: [
    "how to become franchise partner in Sitapur",
    "franchise partner Sitapur",
    "become a franchise partner Sitapur",
    "Buyzaar Mart franchise partner",
    "Buyzaar Mart franchise Sitapur",
    "franchise partner eligibility Sitapur",
    "grocery franchise partner Sitapur",
    "retail franchise partner Sitapur",
    "mart franchise partner Sitapur",
    "supermarket franchise Sitapur",
    "mini mart franchise Sitapur",
    "super mart franchise Sitapur",
    "FOCM franchise Sitapur",
    "FOCO franchise Sitapur",
    "franchise business Sitapur",
    "franchise opportunity Sitapur",
    "franchise partnership Sitapur",
    "grocery franchise in Sitapur",
    "franchise partner Uttar Pradesh",
    "franchise partner Biswan",
    "franchise partner Laharpur",
    "franchise partner Mahmudabad",
  ],
  alternates: {
    canonical:
      "https://www.thebuyzaarmart.com/sitapur/how-to-become-franchise-partner-in-sitapur",
  },
  openGraph: {
    title: "How to Become a Franchise Partner in Sitapur | Guide",
    description:
      "How to become a franchise partner in Sitapur: check eligibility, choose FOCM or FOCO, apply with documents, clear the survey and open with Buyzaar Mart.",
    url: "https://www.thebuyzaarmart.com/sitapur/how-to-become-franchise-partner-in-sitapur",
    siteName: "The Buyzaar Mart",
    images: [
      {
        url: "https://www.thebuyzaarmart.com/images/buyzaar-logo.png",
        width: 1200,
        height: 630,
        alt: "How to Become a Franchise Partner in Sitapur | Guide",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Become a Franchise Partner in Sitapur | Guide",
    description:
      "How to become a franchise partner in Sitapur: check eligibility, choose FOCM or FOCO, apply with documents, clear the survey and open with Buyzaar Mart.",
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