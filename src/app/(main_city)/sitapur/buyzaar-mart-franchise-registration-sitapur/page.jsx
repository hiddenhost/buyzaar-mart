import React from "react";
import Banner from "./Banner";
import Content from "./Content";
import Services from "@/app/components/Services";


export const metadata = {
  title: "Buyzaar Mart Franchise Registration Sitapur | Full Process",
  description:
    "Buyzaar Mart franchise registration in Sitapur: steps, application form, documents, store licences, total investment and common mistakes to avoid.",
  keywords: [
    "buyzaar mart franchise registration Sitapur",
    "Buyzaar Mart franchise Sitapur",
    "Buyzaar Mart registration process",
    "Buyzaar Mart application form",
    "grocery franchise registration Sitapur",
    "supermarket franchise registration Sitapur",
    "mart franchise registration Sitapur",
    "franchise registration in Sitapur",
    "grocery store franchise Sitapur",
    "retail franchise Sitapur",
    "mini mart franchise Sitapur",
    "super mart franchise Sitapur",
    "FOCM franchise Sitapur",
    "FOCO franchise Sitapur",
    "franchise documents required",
    "grocery store licence Uttar Pradesh",
    "FSSAI registration grocery store",
    "Buyzaar Mart franchise apply",
    "grocery franchise Biswan",
    "mart franchise Sidhauli",
    "supermarket franchise Laharpur",
    "grocery franchise Mahmudabad",
  ],
  alternates: {
    canonical:
      "https://www.thebuyzaarmart.com/sitapur/buyzaar-mart-franchise-registration-sitapur",
  },
  openGraph: {
    title: "Buyzaar Mart Franchise Registration Sitapur | Full Process",
    description:
      "Buyzaar Mart franchise registration in Sitapur: steps, application form, documents, store licences, total investment and common mistakes to avoid.",
    url: "https://www.thebuyzaarmart.com/sitapur/buyzaar-mart-franchise-registration-sitapur",
    siteName: "The Buyzaar Mart",
    images: [
      {
        url: "https://www.thebuyzaarmart.com/images/buyzaar-logo.png",
        width: 1200,
        height: 630,
        alt: "Buyzaar Mart Franchise Registration Sitapur | Full Process",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Buyzaar Mart Franchise Registration Sitapur | Full Process",
    description:
      "Buyzaar Mart franchise registration in Sitapur: steps, application form, documents, store licences, total investment and common mistakes to avoid.",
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