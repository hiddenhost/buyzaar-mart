import React from "react";
import Banner from "./Banner";
import Content from "./Content";
import Services from "@/app/components/Services";


export const metadata = {
  title: "How to Take a Grocery Mart Franchise in Sitapur",
  description:
    "Know how to take a franchise of a grocery mart in Sitapur. Check The Buyzaar Mart models, total investment, agreement terms and key questions.",
  keywords: [
    "how to take franchise of grocery mart in Sitapur",
    "grocery mart franchise in Sitapur",
    "grocery mart franchise Sitapur",
    "take grocery franchise in Sitapur",
    "The Buyzaar Mart Sitapur",
    "Buyzaar Mart franchise",
    "mart franchise in Sitapur",
    "grocery franchise in Sitapur",
    "mart franchise agreement",
    "grocery franchise terms and conditions",
    "grocery mart investment Sitapur",
    "mini mart franchise Sitapur",
    "super mart franchise Sitapur",
    "FOCM grocery mart Sitapur",
    "FOCO grocery mart Sitapur",
    "best mart franchise in Sitapur",
    "open grocery mart in Sitapur",
    "grocery mart business Sitapur",
    "supermarket franchise in Sitapur",
    "retail franchise in Sitapur",
    "grocery mart franchise in Uttar Pradesh",
    "questions before buying a franchise",
  ],
  alternates: {
    canonical:
      "https://www.thebuyzaarmart.com/sitapur/how-to-take-franchise-of-grocery-mart-in-sitapur",
  },
  openGraph: {
    title: "How to Take a Grocery Mart Franchise in Sitapur",
    description:
      "Know how to take a franchise of a grocery mart in Sitapur. Check The Buyzaar Mart models, total investment, agreement terms and key questions.",
    url: "https://www.thebuyzaarmart.com/sitapur/how-to-take-franchise-of-grocery-mart-in-sitapur",
    siteName: "The Buyzaar Mart",
    images: [
      {
        url: "https://www.thebuyzaarmart.com/images/buyzaar-logo.png",
        width: 1200,
        height: 630,
        alt: "How to Take a Grocery Mart Franchise in Sitapur",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Take a Grocery Mart Franchise in Sitapur",
    description:
      "Know how to take a franchise of a grocery mart in Sitapur. Check The Buyzaar Mart models, total investment, agreement terms and key questions.",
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