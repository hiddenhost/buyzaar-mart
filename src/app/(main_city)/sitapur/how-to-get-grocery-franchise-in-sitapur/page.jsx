import React from "react";
import Banner from "./Banner";
import Content from "./Content";
import Services from "@/app/components/Services";


export const metadata = {
  title: "How to Get a Grocery Franchise in Sitapur | Apply",
  description:
    "Learn how to get a grocery franchise in Sitapur with The Buyzaar Mart. Check eligibility, space, documents, total investment and approval steps.",
  keywords: [
    "how to get grocery franchise in Sitapur",
    "get grocery franchise in Sitapur",
    "grocery franchise in Sitapur",
    "grocery franchise Sitapur apply",
    "The Buyzaar Mart Sitapur",
    "Buyzaar Mart franchise",
    "grocery franchise eligibility Sitapur",
    "grocery franchise registration Sitapur",
    "grocery franchise documents",
    "apply for grocery franchise Sitapur",
    "how to take grocery franchise in Sitapur",
    "grocery franchise contact number Sitapur",
    "mart franchise in Sitapur",
    "supermarket franchise in Sitapur",
    "grocery store franchise Sitapur",
    "mini mart franchise Sitapur",
    "grocery franchise investment Sitapur",
    "FOCM franchise Sitapur",
    "FOCO franchise Sitapur",
    "grocery franchise in Uttar Pradesh",
    "best grocery franchise in Sitapur",
    "Buyzaar Mart application process",
  ],
  alternates: {
    canonical:
      "https://www.thebuyzaarmart.com/sitapur/how-to-get-grocery-franchise-in-sitapur",
  },
  openGraph: {
    title: "How to Get a Grocery Franchise in Sitapur | Apply",
    description:
      "Learn how to get a grocery franchise in Sitapur with The Buyzaar Mart. Check eligibility, space, documents, total investment and approval steps.",
    url: "https://www.thebuyzaarmart.com/sitapur/how-to-get-grocery-franchise-in-sitapur",
    siteName: "The Buyzaar Mart",
    images: [
      {
        url: "https://www.thebuyzaarmart.com/images/buyzaar-logo.png",
        width: 1200,
        height: 630,
        alt: "How to Get a Grocery Franchise in Sitapur | Apply",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Get a Grocery Franchise in Sitapur | Apply",
    description:
      "Learn how to get a grocery franchise in Sitapur with The Buyzaar Mart. Check eligibility, space, documents, total investment and approval steps.",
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