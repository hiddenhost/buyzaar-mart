import React from "react";
import Banner from "./Banner";
import Content from "./Content";
import Services from "@/app/components/Services";


export const metadata = {
  title: "Buyzaar Mart Franchise Contact Sitapur | Phone & Email",
  description:
    "Find Buyzaar Mart franchise contact details for Sitapur: phone, email, office address and timings, plus call tips, store formats and total investment.",
  keywords: [
    "buyzaar mart franchise contact Sitapur",
    "Buyzaar Mart contact number",
    "Buyzaar Mart email",
    "Buyzaar Mart office address",
    "Buyzaar Mart helpline",
    "Buyzaar Mart franchise Sitapur",
    "grocery franchise contact Sitapur",
    "supermarket franchise contact Sitapur",
    "mart franchise contact number",
    "retail franchise Sitapur",
    "grocery franchise in Sitapur",
    "supermarket franchise in Sitapur",
    "franchise opportunity Sitapur",
    "mini mart franchise Sitapur",
    "FOCM franchise Sitapur",
    "FOCO franchise Sitapur",
    "Buyzaar Mart franchise enquiry",
    "grocery store franchise Uttar Pradesh",
    "Buyzaar Mart Noida office",
    "mart franchise Biswan",
    "grocery franchise Laharpur",
    "franchise contact Mahmudabad",
  ],
  alternates: {
    canonical:
      "https://www.thebuyzaarmart.com/sitapur/buyzaar-mart-franchise-contact-sitapur",
  },
  openGraph: {
    title: "Buyzaar Mart Franchise Contact Sitapur | Phone & Email",
    description:
      "Find Buyzaar Mart franchise contact details for Sitapur: phone, email, office address and timings, plus call tips, store formats and total investment.",
    url: "https://www.thebuyzaarmart.com/sitapur/buyzaar-mart-franchise-contact-sitapur",
    siteName: "The Buyzaar Mart",
    images: [
      {
        url: "https://www.thebuyzaarmart.com/images/buyzaar-logo.png",
        width: 1200,
        height: 630,
        alt: "Buyzaar Mart Franchise Contact Sitapur | Phone & Email",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Buyzaar Mart Franchise Contact Sitapur | Phone & Email",
    description:
      "Find Buyzaar Mart franchise contact details for Sitapur: phone, email, office address and timings, plus call tips, store formats and total investment.",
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