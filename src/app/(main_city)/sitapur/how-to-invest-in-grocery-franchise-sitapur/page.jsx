import React from "react";
import Banner from "./Banner";
import Content from "./Content";
import Services from "@/app/components/Services";


export const metadata = {
  title: "How to Invest in Grocery Franchise in Sitapur | Buyzaar Mart",
  description:
    "Learn how to invest in a grocery franchise in Sitapur with The Buyzaar Mart. Check models, space, total investment, documents and application steps.",
  keywords: [
    "how to invest in grocery franchise Sitapur",
    "grocery franchise in Sitapur",
    "grocery franchise Sitapur",
    "The Buyzaar Mart Sitapur",
    "Buyzaar Mart franchise",
    "supermarket franchise in Sitapur",
    "mart franchise in Sitapur",
    "retail franchise in Sitapur",
    "invest in grocery business Sitapur",
    "grocery store franchise Sitapur",
    "how to open a mart in Sitapur",
    "best grocery franchise in Sitapur",
    "FOCM franchise Sitapur",
    "FOCO franchise Sitapur",
    "mini mart franchise Sitapur",
    "super mart franchise Sitapur",
    "hyper mart franchise Sitapur",
    "grocery franchise investment Sitapur",
    "grocery franchise in Uttar Pradesh",
    "supermarket business in Sitapur",
    "apply for grocery franchise Sitapur",
    "franchise business in Sitapur",
  ],
  alternates: {
    canonical:
      "https://www.thebuyzaarmart.com/sitapur/how-to-invest-in-grocery-franchise-sitapur",
  },
  openGraph: {
    title: "How to Invest in Grocery Franchise in Sitapur | Buyzaar Mart",
    description:
      "Learn how to invest in a grocery franchise in Sitapur with The Buyzaar Mart. Check models, space, total investment, documents and application steps.",
    url: "https://www.thebuyzaarmart.com/sitapur/how-to-invest-in-grocery-franchise-sitapur",
    siteName: "The Buyzaar Mart",
    images: [
      {
        url: "https://www.thebuyzaarmart.com/images/buyzaar-logo.png",
        width: 1200,
        height: 630,
        alt: "How to Invest in Grocery Franchise in Sitapur | Buyzaar Mart",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Invest in Grocery Franchise in Sitapur | Buyzaar Mart",
    description:
      "Learn how to invest in a grocery franchise in Sitapur with The Buyzaar Mart. Check models, space, total investment, documents and application steps.",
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