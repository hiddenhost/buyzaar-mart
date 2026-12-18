import React from "react";
import Banner from "./Banner";
import Content from "./Content";
import Services from "@/app/components/Services";

export const metadata = {
  title: "Retail Franchise Investment in Sitapur | Cost & Returns",
  description:
    "Explore retail franchise investment in Sitapur with The Buyzaar Mart. Compare total cost, models, risk, return factors and due diligence checks.",
  keywords: [
    "retail franchise investment Sitapur",
    "retail franchise investment in Sitapur",
    "retail franchise in Sitapur",
    "retail franchise cost Sitapur",
    "The Buyzaar Mart Sitapur",
    "Buyzaar Mart franchise",
    "grocery franchise investment Sitapur",
    "supermarket franchise investment Sitapur",
    "mart franchise investment Sitapur",
    "retail business investment Sitapur",
    "best retail franchise to invest in Sitapur",
    "retail franchise returns",
    "retail franchise payback period",
    "retail franchise profit margin",
    "FOCM investment Sitapur",
    "FOCO investment Sitapur",
    "retail store franchise Sitapur",
    "grocery franchise in Sitapur",
    "business investment in Sitapur",
    "retail franchise in Uttar Pradesh",
    "organised retail investment",
    "invest in retail franchise Sitapur",
  ],
  alternates: {
    canonical:
      "https://www.thebuyzaarmart.com/sitapur/retail-franchise-investment-sitapur",
  },
  openGraph: {
    title: "Retail Franchise Investment in Sitapur | Cost & Returns",
    description:
      "Explore retail franchise investment in Sitapur with The Buyzaar Mart. Compare total cost, models, risk, return factors and due diligence checks.",
    url: "https://www.thebuyzaarmart.com/sitapur/retail-franchise-investment-sitapur",
    siteName: "The Buyzaar Mart",
    images: [
      {
        url: "https://www.thebuyzaarmart.com/images/buyzaar-logo.png",
        width: 1200,
        height: 630,
        alt: "Retail Franchise Investment in Sitapur | Cost & Returns",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Retail Franchise Investment in Sitapur | Cost & Returns",
    description:
      "Explore retail franchise investment in Sitapur with The Buyzaar Mart. Compare total cost, models, risk, return factors and due diligence checks.",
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