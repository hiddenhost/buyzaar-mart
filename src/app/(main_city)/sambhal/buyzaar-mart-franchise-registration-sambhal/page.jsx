import React from "react";
import Banner from "./Banner";
import Content from "./Content";
import Services from "@/app/components/Services";


export const metadata = {
  title: "Buyzaar Mart Franchise Registration Sambhal | Form, Documents, Cost",
  description:
    "Buyzaar Mart franchise registration in Sambhal: application form steps, documents, site visit, agreement and total investment from ₹18.5 Lakh. Register today.",
  keywords: [
    "buyzaar mart franchise registration sambhal",
    "buyzaar mart franchise registration",
    "buyzaar mart franchise application form",
    "buyzaar mart franchise documents",
    "buyzaar mart franchise sambhal",
    "how to register buyzaar mart franchise",
    "supermarket franchise registration",
    "grocery franchise registration sambhal",
    "mart franchise sambhal",
    "supermarket franchise sambhal",
    "grocery franchise sambhal",
    "retail franchise sambhal",
    "franchise opportunity in sambhal",
    "buyzaar mart franchise cost",
    "buyzaar mart franchise process",
    "mini mart franchise",
    "super mart franchise",
    "hyper mart franchise",
    "FOCM franchise",
    "FOCO franchise",
    "low investment grocery franchise",
    "grocery franchise under 20 lakh",
    "supermarket franchise Uttar Pradesh",
    "grocery franchise Uttar Pradesh",
  ],
  alternates: {
    canonical:
      "https://www.thebuyzaarmart.com/sambhal/buyzaar-mart-franchise-registration-sambhal",
  },
  openGraph: {
    title: "Buyzaar Mart Franchise Registration Sambhal | Form, Documents, Cost",
    description:
      "Buyzaar Mart franchise registration in Sambhal: application form steps, documents, site visit, agreement and total investment from ₹18.5 Lakh. Register today.",
    url: "https://www.thebuyzaarmart.com/sambhal/buyzaar-mart-franchise-registration-sambhal",
    siteName: "The Buyzaar Mart",
    images: [
      {
        url: "https://www.thebuyzaarmart.com/images/buyzaar-logo.png",
        width: 1200,
        height: 630,
        alt: "Buyzaar Mart Franchise Registration Sambhal | Form, Documents, Cost",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Buyzaar Mart Franchise Registration Sambhal | Form, Documents, Cost",
    description:
      "Buyzaar Mart franchise registration in Sambhal: application form steps, documents, site visit, agreement and total investment from ₹18.5 Lakh. Register today.",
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