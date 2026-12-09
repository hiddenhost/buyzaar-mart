import React from "react";
import Banner from "./Banner";
import Content from "./Content";
import Services from "@/app/components/Services";

export const metadata = {
  title:
    "Buyzaar Mart Franchise Enquiry Sambhal | How to Enquire & Cost",
  description:
    "Make a Buyzaar Mart franchise enquiry in Sambhal: what to share, questions to ask, total investment from ₹18.5 Lakh and next steps. Call or apply online today.",
  keywords: [
    "buyzaar mart franchise enquiry sambhal",
    "buyzaar mart franchise enquiry",
    "buyzaar mart franchise sambhal",
    "buyzaar mart franchise contact number",
    "buyzaar mart franchise inquiry form",
    "supermarket franchise enquiry",
    "grocery franchise enquiry sambhal",
    "mart franchise enquiry sambhal",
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
    "franchise enquiry India",
  ],
  alternates: {
    canonical:
      "https://www.thebuyzaarmart.com/sambhal/buyzaar-mart-franchise-enquiry-sambhal",
  },
  openGraph: {
    title:
      "Buyzaar Mart Franchise Enquiry Sambhal | How to Enquire & Cost",
    description:
      "Make a Buyzaar Mart franchise enquiry in Sambhal: what to share, questions to ask, total investment from ₹18.5 Lakh and next steps. Call or apply online today.",
    url:
      "https://www.thebuyzaarmart.com/sambhal/buyzaar-mart-franchise-enquiry-sambhal",
    siteName: "The Buyzaar Mart",
    images: [
      {
        url: "https://www.thebuyzaarmart.com/images/buyzaar-logo.png",
        width: 1200,
        height: 630,
        alt:
          "Buyzaar Mart Franchise Enquiry Sambhal | How to Enquire & Cost",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Buyzaar Mart Franchise Enquiry Sambhal | How to Enquire & Cost",
    description:
      "Make a Buyzaar Mart franchise enquiry in Sambhal: what to share, questions to ask, total investment from ₹18.5 Lakh and next steps. Call or apply online today.",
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