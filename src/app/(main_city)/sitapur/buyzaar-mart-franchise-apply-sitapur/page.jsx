import React from "react";
import Banner from "./Banner";
import Content from "./Content";
import Services from "@/app/components/Services";


export const metadata = {
  title: "Buyzaar Mart Franchise Apply Sitapur | Open Your Store",
  description:
    "Apply for a Buyzaar Mart franchise in Sitapur. Check FOCM and FOCO models, store formats, documents, total investment, support and steps to apply.",
  keywords: [
    "buyzaar mart franchise apply Sitapur",
    "Buyzaar Mart franchise Sitapur",
    "grocery franchise in Sitapur",
    "supermarket franchise Sitapur",
    "mart franchise Sitapur",
    "retail franchise Sitapur",
    "franchise opportunity in Sitapur",
    "grocery store franchise Sitapur",
    "kirana store franchise Sitapur",
    "mini mart franchise Sitapur",
    "super mart franchise Sitapur",
    "hyper mart franchise Sitapur",
    "FOCM franchise Sitapur",
    "FOCO franchise Sitapur",
    "best franchise to open in Sitapur",
    "franchise business in Sitapur",
    "Buyzaar Mart franchise enquiry",
    "Buyzaar Mart franchise contact",
    "organised retail franchise UP",
    "grocery franchise Uttar Pradesh",
    "supermarket franchise Biswan",
    "mart franchise Mahmudabad",
    "grocery franchise Laharpur",
  ],
  alternates: {
    canonical:
      "https://www.thebuyzaarmart.com/sitapur/buyzaar-mart-franchise-apply-sitapur",
  },
  openGraph: {
    title: "Buyzaar Mart Franchise Apply Sitapur | Open Your Store",
    description:
      "Apply for a Buyzaar Mart franchise in Sitapur. Check FOCM and FOCO models, store formats, documents, total investment, support and steps to apply.",
    url: "https://www.thebuyzaarmart.com/sitapur/buyzaar-mart-franchise-apply-sitapur",
    siteName: "The Buyzaar Mart",
    images: [
      {
        url: "https://www.thebuyzaarmart.com/images/buyzaar-logo.png",
        width: 1200,
        height: 630,
        alt: "Buyzaar Mart Franchise Apply Sitapur | Open Your Store",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Buyzaar Mart Franchise Apply Sitapur | Open Your Store",
    description:
      "Apply for a Buyzaar Mart franchise in Sitapur. Check FOCM and FOCO models, store formats, documents, total investment, support and steps to apply.",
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