import React from "react";
import Banner from "./Banner";
import Content from "./Content";
import Services from "@/app/components/Services";

export const metadata = {
  title:
    "Buyzaar Mart Franchise Apply Sambhal | Process, Documents, Cost",
  description:
    "Apply for a Buyzaar Mart franchise in Sambhal: eligibility, application form, documents, site survey and total investment from ₹18.5 Lakh. Enquire today.",
  keywords: [
    "buyzaar mart franchise apply sambhal",
    "apply buyzaar mart franchise",
    "buyzaar mart franchise sambhal",
    "buyzaar mart franchise application form",
    "buyzaar mart franchise enquiry",
    "buyzaar mart franchise documents",
    "buyzaar mart franchise eligibility",
    "supermarket franchise sambhal",
    "grocery franchise sambhal",
    "mart franchise sambhal",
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
    "franchise application process India",
  ],
  alternates: {
    canonical:
      "https://www.thebuyzaarmart.com/sambhal/buyzaar-mart-franchise-apply-sambhal",
  },
  openGraph: {
    title:
      "Buyzaar Mart Franchise Apply Sambhal | Process, Documents, Cost",
    description:
      "Apply for a Buyzaar Mart franchise in Sambhal: eligibility, application form, documents, site survey and total investment from ₹18.5 Lakh. Enquire today.",
    url:
      "https://www.thebuyzaarmart.com/sambhal/buyzaar-mart-franchise-apply-sambhal",
    siteName: "The Buyzaar Mart",
    images: [
      {
        url: "https://www.thebuyzaarmart.com/images/buyzaar-logo.png",
        width: 1200,
        height: 630,
        alt:
          "Buyzaar Mart Franchise Apply Sambhal | Process, Documents, Cost",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Buyzaar Mart Franchise Apply Sambhal | Process, Documents, Cost",
    description:
      "Apply for a Buyzaar Mart franchise in Sambhal: eligibility, application form, documents, site survey and total investment from ₹18.5 Lakh. Enquire today.",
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