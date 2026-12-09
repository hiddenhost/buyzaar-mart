import React from "react";
import Banner from "./Banner";
import Content from "./Content";
import Services from "@/app/components/Services";

export const metadata = {
  title:
    "Buyzaar Mart FOCM Franchise in Sambhal | Company-Managed Store",
  description:
    "Explore the Buyzaar Mart FOCM franchise in Sambhal. Understand Franchise Owned Company Managed, owner and company roles, total investment from ₹18.5 lakh, 18–20% margin outlook, process and how to apply.",
  keywords: [
    "buyzaar mart focm franchise sambhal",
    "focm franchise sambhal",
    "franchise owned company managed",
    "focm model franchise",
    "focm grocery store sambhal",
    "company managed grocery franchise",
    "managed grocery franchise",
    "buyzaar mart franchise sambhal",
    "grocery franchise in sambhal",
    "supermarket franchise in sambhal",
    "focm vs foco",
    "mini mart focm franchise",
    "super mart focm franchise",
    "hyper mart focm franchise",
    "franchise from 18.5 lakh",
    "grocery franchise under 20 lakh",
    "franchise investment sambhal",
    "supermarket franchise roi",
    "grocery franchise 18 to 20 percent margin",
    "low involvement franchise",
    "grocery franchise uttar pradesh",
    "focm franchise enquiry",
  ],
  alternates: {
    canonical:
      "https://www.thebuyzaarmart.com/sambhal/buyzaar-mart-focm-franchise-sambhal",
  },
  openGraph: {
    title:
      "Buyzaar Mart FOCM Franchise in Sambhal | Company-Managed Store",
    description:
      "Explore the Buyzaar Mart FOCM franchise in Sambhal. Understand Franchise Owned Company Managed, owner and company roles, total investment from ₹18.5 lakh, 18–20% margin outlook, process and how to apply.",
    url:
      "https://www.thebuyzaarmart.com/sambhal/buyzaar-mart-focm-franchise-sambhal",
    siteName: "The Buyzaar Mart",
    images: [
      {
        url: "https://www.thebuyzaarmart.com/images/buyzaar-logo.png",
        width: 1200,
        height: 630,
        alt:
          "Buyzaar Mart FOCM Franchise in Sambhal | Company-Managed Store",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Buyzaar Mart FOCM Franchise in Sambhal | Company-Managed Store",
    description:
      "Explore the Buyzaar Mart FOCM franchise in Sambhal. Understand Franchise Owned Company Managed, owner and company roles, total investment from ₹18.5 lakh, 18–20% margin outlook, process and how to apply.",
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