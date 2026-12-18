import React from "react";
import Banner from "./Banner";
import Content from "./Content";
import Services from "@/app/components/Services";


export const metadata = {
  title: "Buyzaar Mart Franchise Details Sitapur | Models & Process",
  description:
    "Get Buyzaar Mart franchise details for Sitapur: FOCM and FOCO models, store formats, total investment, documents, support and the application process.",
  keywords: [
    "buyzaar mart franchise details Sitapur",
    "Buyzaar Mart franchise Sitapur",
    "Buyzaar Mart franchise information",
    "Buyzaar Mart franchise models",
    "Buyzaar Mart franchise process",
    "grocery franchise details Sitapur",
    "supermarket franchise details Sitapur",
    "mart franchise details Sitapur",
    "retail franchise Sitapur",
    "grocery franchise in Sitapur",
    "supermarket franchise in Sitapur",
    "FOCM franchise Sitapur",
    "FOCO franchise Sitapur",
    "mini mart franchise Sitapur",
    "super mart franchise Sitapur",
    "hyper mart franchise Sitapur",
    "franchise documents required",
    "franchise business Sitapur",
    "franchise opportunity in Sitapur",
    "grocery franchise Uttar Pradesh",
    "supermarket franchise Biswan",
    "mart franchise Mahmudabad",
  ],
  alternates: {
    canonical:
      "https://www.thebuyzaarmart.com/sitapur/buyzaar-mart-franchise-details-sitapur",
  },
  openGraph: {
    title: "Buyzaar Mart Franchise Details Sitapur | Models & Process",
    description:
      "Get Buyzaar Mart franchise details for Sitapur: FOCM and FOCO models, store formats, total investment, documents, support and the application process.",
    url: "https://www.thebuyzaarmart.com/sitapur/buyzaar-mart-franchise-details-sitapur",
    siteName: "The Buyzaar Mart",
    images: [
      {
        url: "https://www.thebuyzaarmart.com/images/buyzaar-logo.png",
        width: 1200,
        height: 630,
        alt: "Buyzaar Mart Franchise Details Sitapur | Models & Process",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Buyzaar Mart Franchise Details Sitapur | Models & Process",
    description:
      "Get Buyzaar Mart franchise details for Sitapur: FOCM and FOCO models, store formats, total investment, documents, support and the application process.",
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