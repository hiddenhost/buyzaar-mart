import React from "react";
import Banner from "./Banner";
import Content from "./Content";
import Services from "@/app/components/Services";


export const metadata = {
  title: "Buyzaar Mart Franchise Enquiry Sitapur | Ask Before You Start",
  description:
    "Send a Buyzaar Mart franchise enquiry from Sitapur. Get contact details, questions to ask, store formats, total investment and the next steps.",
  keywords: [
    "buyzaar mart franchise enquiry Sitapur",
    "Buyzaar Mart franchise Sitapur",
    "Buyzaar Mart contact number",
    "Buyzaar Mart franchise contact Sitapur",
    "grocery franchise enquiry Sitapur",
    "supermarket franchise enquiry Sitapur",
    "mart franchise enquiry Sitapur",
    "retail franchise enquiry Sitapur",
    "franchise enquiry in Sitapur",
    "grocery franchise in Sitapur",
    "supermarket franchise in Sitapur",
    "mini mart franchise Sitapur",
    "grocery store franchise Sitapur",
    "FOCM franchise Sitapur",
    "FOCO franchise Sitapur",
    "franchise business Sitapur",
    "best mart franchise Sitapur",
    "Buyzaar Mart franchise cost",
    "grocery franchise Uttar Pradesh",
    "mart franchise Biswan",
    "grocery franchise Sidhauli",
    "supermarket franchise Mahmudabad",
  ],
  alternates: {
    canonical:
      "https://www.thebuyzaarmart.com/sitapur/buyzaar-mart-franchise-enquiry-sitapur",
  },
  openGraph: {
    title: "Buyzaar Mart Franchise Enquiry Sitapur | Ask Before You Start",
    description:
      "Send a Buyzaar Mart franchise enquiry from Sitapur. Get contact details, questions to ask, store formats, total investment and the next steps.",
    url: "https://www.thebuyzaarmart.com/sitapur/buyzaar-mart-franchise-enquiry-sitapur",
    siteName: "The Buyzaar Mart",
    images: [
      {
        url: "https://www.thebuyzaarmart.com/images/buyzaar-logo.png",
        width: 1200,
        height: 630,
        alt: "Buyzaar Mart Franchise Enquiry Sitapur | Ask Before You Start",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Buyzaar Mart Franchise Enquiry Sitapur | Ask Before You Start",
    description:
      "Send a Buyzaar Mart franchise enquiry from Sitapur. Get contact details, questions to ask, store formats, total investment and the next steps.",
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