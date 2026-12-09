import React from "react";
import Banner from "./Banner";
import Content from "./Content";
import Services from "@/app/components/Services";


export const metadata = {
  title: "How to Open a Mart Franchise in Sambhal | The Buyzaar Mart",
  description:
    "Learn how to open a mart franchise in Sambhal with The Buyzaar Mart. Know store formats, FOCM and FOCO models, total investment, process, support and how to apply today.",
  keywords: [
    "how to open mart franchise in sambhal",
    "mart franchise in sambhal",
    "grocery franchise in sambhal",
    "supermarket franchise in sambhal",
    "buyzaar mart franchise sambhal",
    "retail franchise sambhal",
    "franchise opportunity in sambhal",
    "mini mart franchise sambhal",
    "super mart franchise",
    "hyper mart franchise",
    "FOCM franchise",
    "FOCO franchise",
    "neighbourhood supermarket franchise",
    "FMCG retail franchise Uttar Pradesh",
    "branded grocery franchise",
    "organised retail franchise",
    "low investment franchise UP",
    "profitable franchise sambhal",
    "start grocery store sambhal",
    "buyzaar mart franchise contact",
    "apply for mart franchise",
    "best franchise to open in sambhal",
  ],
  alternates: {
    canonical:
      "https://www.thebuyzaarmart.com/sambhal/how-to-open-mart-franchise-in-sambhal",
  },
  openGraph: {
    title: "How to Open a Mart Franchise in Sambhal | The Buyzaar Mart",
    description:
      "Learn how to open a mart franchise in Sambhal with The Buyzaar Mart. Know store formats, FOCM and FOCO models, total investment, process, support and how to apply today.",
    url: "https://www.thebuyzaarmart.com/sambhal/how-to-open-mart-franchise-in-sambhal",
    siteName: "The Buyzaar Mart",
    images: [
      {
        url: "https://www.thebuyzaarmart.com/images/buyzaar-logo.png",
        width: 1200,
        height: 630,
        alt: "How to Open a Mart Franchise in Sambhal | The Buyzaar Mart",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Open a Mart Franchise in Sambhal | The Buyzaar Mart",
    description:
      "Learn how to open a mart franchise in Sambhal with The Buyzaar Mart. Know store formats, FOCM and FOCO models, total investment, process, support and how to apply today.",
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