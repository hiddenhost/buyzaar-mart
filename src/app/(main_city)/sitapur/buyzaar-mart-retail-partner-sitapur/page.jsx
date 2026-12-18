import React from "react";
import Banner from "./Banner";
import Content from "./Content";
import Services from "@/app/components/Services";


export const metadata = {
  title: "Buyzaar Mart Retail Partner Sitapur | Grow With Us",
  description:
    "Become a Buyzaar Mart retail partner in Sitapur. Learn partnership models, roles, store formats, daily operations, support and total investment.",
  keywords: [
    "buyzaar mart retail partner Sitapur",
    "Buyzaar Mart partner",
    "retail partner Sitapur",
    "become retail partner in Sitapur",
    "Buyzaar Mart franchise Sitapur",
    "grocery retail partnership Sitapur",
    "supermarket partner Sitapur",
    "mart franchise Sitapur",
    "retail franchise Sitapur",
    "grocery franchise in Sitapur",
    "supermarket franchise in Sitapur",
    "retail business opportunity Sitapur",
    "franchise partner Uttar Pradesh",
    "FOCM partnership Sitapur",
    "FOCO partnership Sitapur",
    "mini mart franchise Sitapur",
    "neighbourhood store business",
    "organised retail Sitapur",
    "retail partner Biswan",
    "grocery partner Mahmudabad",
    "store partnership Laharpur",
    "grocery store business Sidhauli",
  ],
  alternates: {
    canonical:
      "https://www.thebuyzaarmart.com/sitapur/buyzaar-mart-retail-partner-sitapur",
  },
  openGraph: {
    title: "Buyzaar Mart Retail Partner Sitapur | Grow With Us",
    description:
      "Become a Buyzaar Mart retail partner in Sitapur. Learn partnership models, roles, store formats, daily operations, support and total investment.",
    url: "https://www.thebuyzaarmart.com/sitapur/buyzaar-mart-retail-partner-sitapur",
    siteName: "The Buyzaar Mart",
    images: [
      {
        url: "https://www.thebuyzaarmart.com/images/buyzaar-logo.png",
        width: 1200,
        height: 630,
        alt: "Buyzaar Mart Retail Partner Sitapur | Grow With Us",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Buyzaar Mart Retail Partner Sitapur | Grow With Us",
    description:
      "Become a Buyzaar Mart retail partner in Sitapur. Learn partnership models, roles, store formats, daily operations, support and total investment.",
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