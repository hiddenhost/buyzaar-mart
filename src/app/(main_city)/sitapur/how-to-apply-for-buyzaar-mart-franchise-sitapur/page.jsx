import React from "react";
import Banner from "./Banner";
import Content from "./Content";
import Services from "@/app/components/Services";


export const metadata = {
  title: "How to Apply for Buyzaar Mart Franchise in Sitapur",
  description:
    "How to apply for a Buyzaar Mart franchise in Sitapur: choose a model and location, prepare documents, submit the form and launch your store.",
  keywords: [
    "how to apply for buyzaar mart franchise Sitapur",
    "Buyzaar Mart franchise apply online",
    "Buyzaar Mart franchise Sitapur",
    "how to open mart franchise in Sitapur",
    "how to start grocery franchise Sitapur",
    "how to get supermarket franchise Sitapur",
    "grocery franchise in Sitapur",
    "supermarket franchise in Sitapur",
    "mart franchise in Sitapur",
    "retail franchise Sitapur",
    "grocery store franchise Sitapur",
    "mini mart franchise Sitapur",
    "FOCM franchise Sitapur",
    "FOCO franchise Sitapur",
    "Buyzaar Mart application form",
    "franchise application process",
    "franchise business in Sitapur",
    "grocery franchise Uttar Pradesh",
    "grocery franchise Biswan",
    "mart franchise Mahmudabad",
    "supermarket franchise Laharpur",
    "mart franchise Sidhauli",
  ],
  alternates: {
    canonical:
      "https://www.thebuyzaarmart.com/sitapur/how-to-apply-for-buyzaar-mart-franchise-sitapur",
  },
  openGraph: {
    title: "How to Apply for Buyzaar Mart Franchise in Sitapur",
    description:
      "How to apply for a Buyzaar Mart franchise in Sitapur: choose a model and location, prepare documents, submit the form and launch your store.",
    url: "https://www.thebuyzaarmart.com/sitapur/how-to-apply-for-buyzaar-mart-franchise-sitapur",
    siteName: "The Buyzaar Mart",
    images: [
      {
        url: "https://www.thebuyzaarmart.com/images/buyzaar-logo.png",
        width: 1200,
        height: 630,
        alt: "How to Apply for Buyzaar Mart Franchise in Sitapur",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Apply for Buyzaar Mart Franchise in Sitapur",
    description:
      "How to apply for a Buyzaar Mart franchise in Sitapur: choose a model and location, prepare documents, submit the form and launch your store.",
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