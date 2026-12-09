import React from "react";
import Banner from "./Banner";
import Content from "./Content";
import Services from "@/app/components/Services";


export const metadata = {
  title: "Buyzaar Mart Franchise Contact Sambhal | Phone, Email, Address",
  description:
    "Buyzaar Mart franchise contact for Sambhal: phone, email, Noida office address, how to enquire and total investment from ₹18.5 Lakh. Reach the team today.",
  keywords: [
    "buyzaar mart franchise contact sambhal",
    "buyzaar mart franchise contact number",
    "buyzaar mart contact number",
    "buyzaar mart email id",
    "buyzaar mart office address",
    "buyzaar mart franchise enquiry",
    "buyzaar mart franchise sambhal",
    "supermarket franchise contact",
    "grocery franchise contact sambhal",
    "mart franchise sambhal",
    "supermarket franchise sambhal",
    "grocery franchise sambhal",
    "retail franchise sambhal",
    "franchise opportunity in sambhal",
    "buyzaar mart franchise cost",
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
      "https://www.thebuyzaarmart.com/sambhal/buyzaar-mart-franchise-contact-sambhal",
  },
  openGraph: {
    title: "Buyzaar Mart Franchise Contact Sambhal | Phone, Email, Address",
    description:
      "Buyzaar Mart franchise contact for Sambhal: phone, email, Noida office address, how to enquire and total investment from ₹18.5 Lakh. Reach the team today.",
    url: "https://www.thebuyzaarmart.com/sambhal/buyzaar-mart-franchise-contact-sambhal",
    siteName: "The Buyzaar Mart",
    images: [
      {
        url: "https://www.thebuyzaarmart.com/images/buyzaar-logo.png",
        width: 1200,
        height: 630,
        alt: "Buyzaar Mart Franchise Contact Sambhal | Phone, Email, Address",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Buyzaar Mart Franchise Contact Sambhal | Phone, Email, Address",
    description:
      "Buyzaar Mart franchise contact for Sambhal: phone, email, Noida office address, how to enquire and total investment from ₹18.5 Lakh. Reach the team today.",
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