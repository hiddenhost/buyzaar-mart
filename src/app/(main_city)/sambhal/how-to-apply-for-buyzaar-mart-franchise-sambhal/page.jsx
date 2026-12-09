import React from "react";
import Banner from "./Banner";
import Content from "./Content";
import Services from "@/app/components/Services";

export const metadata = {
  title:
    "How to Apply for Buyzaar Mart Franchise in Sambhal | The Buyzaar Mart",
  description:
    "Learn how to apply for a Buyzaar Mart franchise in Sambhal. See the inquiry steps, documents, FOCM model, total investment from ₹18.5 lakh, store formats, payback estimate and contact details.",
  keywords: [
    "how to apply for buyzaar mart franchise sambhal",
    "buyzaar mart franchise sambhal",
    "apply for buyzaar mart franchise",
    "buyzaar mart franchise application",
    "buyzaar mart franchise inquiry form",
    "grocery franchise in sambhal",
    "supermarket franchise in sambhal",
    "franchise from 18.5 lakh",
    "grocery franchise under 20 lakh",
    "FOCM franchise",
    "franchise owned company managed",
    "mini mart franchise",
    "super mart franchise",
    "hyper mart franchise",
    "managed grocery franchise",
    "grocery franchise uttar pradesh",
    "franchise documents and KYC",
    "franchise investment calculator",
    "grocery franchise payback period",
    "neighbourhood supermarket franchise",
    "buyzaar mart franchise contact",
    "best grocery franchise to apply in sambhal",
  ],
  alternates: {
    canonical:
      "https://www.thebuyzaarmart.com/sambhal/how-to-apply-for-buyzaar-mart-franchise-sambhal",
  },
  openGraph: {
    title:
      "How to Apply for Buyzaar Mart Franchise in Sambhal | The Buyzaar Mart",
    description:
      "Learn how to apply for a Buyzaar Mart franchise in Sambhal. See the inquiry steps, documents, FOCM model, total investment from ₹18.5 lakh, store formats, payback estimate and contact details.",
    url:
      "https://www.thebuyzaarmart.com/sambhal/how-to-apply-for-buyzaar-mart-franchise-sambhal",
    siteName: "The Buyzaar Mart",
    images: [
      {
        url: "https://www.thebuyzaarmart.com/images/buyzaar-logo.png",
        width: 1200,
        height: 630,
        alt:
          "How to Apply for Buyzaar Mart Franchise in Sambhal | The Buyzaar Mart",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "How to Apply for Buyzaar Mart Franchise in Sambhal | The Buyzaar Mart",
    description:
      "Learn how to apply for a Buyzaar Mart franchise in Sambhal. See the inquiry steps, documents, FOCM model, total investment from ₹18.5 lakh, store formats, payback estimate and contact details.",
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