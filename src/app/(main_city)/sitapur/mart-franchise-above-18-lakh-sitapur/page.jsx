import React from "react";
import Banner from "./Banner";
import Content from "./Content";
import Services from "@/app/components/Services";

const title = "Mart Franchise Above 18 Lakh in Sitapur | Compare";
const description =
  "Explore a mart franchise above 18 lakh in Sitapur. Compare The Buyzaar Mart store formats, total investment ranges, space and application steps.";
const url =
  "https://www.thebuyzaarmart.com/sitapur/mart-franchise-above-18-lakh-in-sitapur";
const logo = "https://www.thebuyzaarmart.com/images/buyzaar-logo.png";

export const metadata = {
  title,
  description,
  keywords: [
    "mart franchise above 18 lakh Sitapur",
    "mart franchise above 18 lakh",
    "mart franchise in Sitapur",
    "mart franchise investment Sitapur",
    "The Buyzaar Mart Sitapur",
    "Buyzaar Mart franchise",
    "supermarket franchise above 18 lakh",
    "grocery franchise above 18 lakh",
    "franchise business above 18 lakh Sitapur",
    "mini mart franchise Sitapur",
    "super mart franchise Sitapur",
    "hyper mart franchise Sitapur",
    "mart franchise cost in Sitapur",
    "grocery franchise in Sitapur",
    "supermarket franchise in Sitapur",
    "retail franchise in Sitapur",
    "open a mart in Sitapur",
    "FOCM mart franchise Sitapur",
    "FOCO mart franchise Sitapur",
    "mart franchise in Uttar Pradesh",
    "supermarket investment Sitapur",
    "apply for mart franchise Sitapur",
  ],
  alternates: { canonical: url },
  openGraph: {
    title,
    description,
    url,
    siteName: "The Buyzaar Mart",
    images: [{ url: logo, width: 1200, height: 630, alt: title }],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [logo],
  },
  icons: { icon: "/images/buyzaar-logo.png" },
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