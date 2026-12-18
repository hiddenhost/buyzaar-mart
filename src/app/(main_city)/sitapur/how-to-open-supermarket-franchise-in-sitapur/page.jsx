import React from "react";
import Banner from "./Banner";
import Content from "./Content";
import Services from "@/app/components/Services";


export const metadata = {
  title: "How to Open a Supermarket Franchise in Sitapur",
  description:
    "Learn how to open a supermarket franchise in Sitapur with The Buyzaar Mart. Explore formats, total investment, site selection, departments and setup.",
  keywords: [
    "how to open supermarket franchise in Sitapur",
    "supermarket franchise in Sitapur",
    "supermarket franchise Sitapur",
    "open supermarket in Sitapur",
    "The Buyzaar Mart Sitapur",
    "Buyzaar Mart franchise",
    "supermarket business in Sitapur",
    "super mart franchise Sitapur",
    "hyper mart franchise Sitapur",
    "grocery supermarket franchise Sitapur",
    "mart franchise in Sitapur",
    "retail franchise in Sitapur",
    "best supermarket franchise in Sitapur",
    "supermarket franchise investment Sitapur",
    "apply for supermarket franchise Sitapur",
    "FOCM supermarket franchise Sitapur",
    "FOCO supermarket franchise Sitapur",
    "organised retail business Sitapur",
    "supermarket setup in Sitapur",
    "supermarket franchise in Uttar Pradesh",
    "start supermarket business Sitapur",
    "how to start a supermarket in Sitapur",
  ],
  alternates: {
    canonical:
      "https://www.thebuyzaarmart.com/sitapur/how-to-open-supermarket-franchise-in-sitapur",
  },
  openGraph: {
    title: "How to Open a Supermarket Franchise in Sitapur",
    description:
      "Learn how to open a supermarket franchise in Sitapur with The Buyzaar Mart. Explore formats, total investment, site selection, departments and setup.",
    url: "https://www.thebuyzaarmart.com/sitapur/how-to-open-supermarket-franchise-in-sitapur",
    siteName: "The Buyzaar Mart",
    images: [
      {
        url: "https://www.thebuyzaarmart.com/images/buyzaar-logo.png",
        width: 1200,
        height: 630,
        alt: "How to Open a Supermarket Franchise in Sitapur",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Open a Supermarket Franchise in Sitapur",
    description:
      "Learn how to open a supermarket franchise in Sitapur with The Buyzaar Mart. Explore formats, total investment, site selection, departments and setup.",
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