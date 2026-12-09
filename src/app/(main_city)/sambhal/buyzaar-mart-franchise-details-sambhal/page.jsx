import React from "react";
import Banner from "./Banner";
import Content from "./Content";
import Services from "@/app/components/Services";


export const metadata = {
  title: "Buyzaar Mart Franchise Details Sambhal | Total Cost from ₹18.5L",
  description:
    "Buyzaar Mart franchise details for Sambhal: FOCM model, store sizes, total investment from ₹18.5 Lakh, margins, support and how to apply. Enquire now.",
  keywords: [
    "buyzaar mart franchise details sambhal",
    "buyzaar mart franchise sambhal",
    "supermarket franchise sambhal",
    "grocery franchise sambhal",
    "mart franchise sambhal",
    "retail franchise sambhal",
    "franchise opportunity in sambhal",
    "grocery store franchise Uttar Pradesh",
    "supermarket franchise Uttar Pradesh",
    "low investment grocery franchise",
    "grocery franchise under 20 lakh",
    "buyzaar mart franchise cost",
    "buyzaar mart franchise investment",
    "FOCM franchise",
    "FOCO franchise",
    "franchise owned company managed",
    "mini mart franchise",
    "super mart franchise",
    "hyper mart franchise",
    "organised retail franchise",
    "how to get buyzaar mart franchise",
    "grocery franchise with full support",
    "supermarket franchise Chandausi",
    "grocery franchise Moradabad region",
  ],
  alternates: {
    canonical:
      "https://www.thebuyzaarmart.com/sambhal/buyzaar-mart-franchise-details-sambhal",
  },
  openGraph: {
    title: "Buyzaar Mart Franchise Details Sambhal | Total Cost from ₹18.5L",
    description:
      "Buyzaar Mart franchise details for Sambhal: FOCM model, store sizes, total investment from ₹18.5 Lakh, margins, support and how to apply. Enquire now.",
    url: "https://www.thebuyzaarmart.com/sambhal/buyzaar-mart-franchise-details-sambhal",
    siteName: "The Buyzaar Mart",
    images: [
      {
        url: "https://www.thebuyzaarmart.com/images/buyzaar-logo.png",
        width: 1200,
        height: 630,
        alt: "Buyzaar Mart Franchise Details Sambhal | Total Cost from ₹18.5L",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Buyzaar Mart Franchise Details Sambhal | Total Cost from ₹18.5L",
    description:
      "Buyzaar Mart franchise details for Sambhal: FOCM model, store sizes, total investment from ₹18.5 Lakh, margins, support and how to apply. Enquire now.",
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