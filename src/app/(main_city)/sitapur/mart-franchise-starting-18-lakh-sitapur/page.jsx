import React from "react";
import Banner from "./Banner";
import Content from "./Content";
import Services from "@/app/components/Services";


export const metadata = {
  title: "Mart Franchise Starting 18 Lakh in Sitapur | Mini Mart",
  description:
    "Searching for a mart franchise starting 18 lakh in Sitapur? Plan a Buyzaar Mart Mini Mart from about ₹18.5 lakh. See space, products and setup.",
  keywords: [
    "mart franchise starting 18 lakh Sitapur",
    "mart franchise 18 lakh",
    "mart franchise in Sitapur",
    "mini mart franchise Sitapur",
    "mini mart franchise cost",
    "The Buyzaar Mart Sitapur",
    "Buyzaar Mart franchise",
    "low investment mart franchise Sitapur",
    "mart franchise under 20 lakh",
    "open mini mart in Sitapur",
    "small supermarket franchise Sitapur",
    "grocery mart franchise Sitapur",
    "mart franchise cost Sitapur",
    "mini mart layout",
    "mini mart business Sitapur",
    "grocery franchise in Sitapur",
    "supermarket franchise in Sitapur",
    "retail franchise in Sitapur",
    "neighbourhood mart franchise",
    "FOCM mart franchise Sitapur",
    "mart franchise in Uttar Pradesh",
    "apply for mart franchise Sitapur",
  ],
  alternates: {
    canonical:
      "https://www.thebuyzaarmart.com/sitapur/mart-franchise-starting-18-lakh-sitapur",
  },
  openGraph: {
    title: "Mart Franchise Starting 18 Lakh in Sitapur | Mini Mart",
    description:
      "Searching for a mart franchise starting 18 lakh in Sitapur? Plan a Buyzaar Mart Mini Mart from about ₹18.5 lakh. See space, products and setup.",
    url: "https://www.thebuyzaarmart.com/sitapur/mart-franchise-starting-18-lakh-sitapur",
    siteName: "The Buyzaar Mart",
    images: [
      {
        url: "https://www.thebuyzaarmart.com/images/buyzaar-logo.png",
        width: 1200,
        height: 630,
        alt: "Mart Franchise Starting 18 Lakh in Sitapur | Mini Mart",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mart Franchise Starting 18 Lakh in Sitapur | Mini Mart",
    description:
      "Searching for a mart franchise starting 18 lakh in Sitapur? Plan a Buyzaar Mart Mini Mart from about ₹18.5 lakh. See space, products and setup.",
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