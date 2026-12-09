import React from "react";
import Banner from "./Banner";
import Content from "./Content";
import Services from "@/app/components/Services";

export const metadata = {
  title:
    "Buyzaar Mart Franchise in Sambhal | Grocery & Supermarket Franchise",
  description:
    "Explore the Buyzaar Mart franchise in Sambhal. See store formats, FOCM model, total investment from ₹18.5 lakh, 18–20% margin outlook, store features, support, application steps and contact details.",
  keywords: [
    "buyzaar mart franchise sambhal",
    "buyzaar mart franchise",
    "grocery franchise in sambhal",
    "supermarket franchise in sambhal",
    "franchise opportunity in sambhal",
    "grocery franchise from 18.5 lakh",
    "grocery franchise under 20 lakh",
    "mini mart franchise sambhal",
    "super mart franchise",
    "hyper mart franchise",
    "FOCM franchise",
    "franchise owned company managed",
    "managed grocery franchise",
    "low investment grocery franchise",
    "affordable supermarket franchise",
    "grocery franchise uttar pradesh",
    "supermarket franchise roi",
    "neighbourhood supermarket franchise",
    "franchise with training and support",
    "FMCG store franchise",
    "buyzaar mart franchise contact",
    "best franchise to open in sambhal",
  ],
  alternates: {
    canonical:
      "https://www.thebuyzaarmart.com/sambhal/buyzaar-mart-franchise-sambhal",
  },
  openGraph: {
    title:
      "Buyzaar Mart Franchise in Sambhal | Grocery & Supermarket Franchise",
    description:
      "Explore the Buyzaar Mart franchise in Sambhal. See store formats, FOCM model, total investment from ₹18.5 lakh, 18–20% margin outlook, store features, support, application steps and contact details.",
    url:
      "https://www.thebuyzaarmart.com/sambhal/buyzaar-mart-franchise-sambhal",
    siteName: "The Buyzaar Mart",
    images: [
      {
        url: "https://www.thebuyzaarmart.com/images/buyzaar-logo.png",
        width: 1200,
        height: 630,
        alt:
          "Buyzaar Mart Franchise in Sambhal | Grocery & Supermarket Franchise",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Buyzaar Mart Franchise in Sambhal | Grocery & Supermarket Franchise",
    description:
      "Explore the Buyzaar Mart franchise in Sambhal. See store formats, FOCM model, total investment from ₹18.5 lakh, 18–20% margin outlook, store features, support, application steps and contact details.",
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