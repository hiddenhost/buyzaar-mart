import React from "react";
import Banner from "./Banner";
import Content from "./Content";
import Services from "@/app/components/Services";


export const metadata = {
  title: "How to Open a Supermarket Franchise in Sambhal | The Buyzaar Mart",
  description:
    "Learn how to open a supermarket franchise in Sambhal with The Buyzaar Mart. Compare Mini, Super and Hyper Mart totals, see what's included, licences, location tips and the step-by-step process.",
  keywords: [
    "how to open supermarket franchise in sambhal",
    "supermarket franchise in sambhal",
    "supermarket franchise opportunity sambhal",
    "open supermarket in sambhal",
    "buyzaar mart supermarket franchise",
    "super mart franchise",
    "hyper mart franchise",
    "mini mart franchise",
    "supermarket franchise investment",
    "supermarket franchise from 18.5 lakh",
    "large format grocery franchise",
    "supermarket franchise uttar pradesh",
    "organised retail franchise",
    "supermarket store setup",
    "POS billing supermarket",
    "FSSAI licence supermarket",
    "supermarket franchise payback period",
    "dedicated account manager franchise",
    "1000 products store",
    "neighbourhood supermarket franchise",
    "supermarket franchise enquiry",
    "best supermarket franchise in sambhal",
  ],
  alternates: {
    canonical:
      "https://www.thebuyzaarmart.com/sambhal/how-to-open-supermarket-franchise-in-sambhal",
  },
  openGraph: {
    title: "How to Open a Supermarket Franchise in Sambhal | The Buyzaar Mart",
    description:
      "Learn how to open a supermarket franchise in Sambhal with The Buyzaar Mart. Compare Mini, Super and Hyper Mart totals, see what's included, licences, location tips and the step-by-step process.",
    url: "https://www.thebuyzaarmart.com/sambhal/how-to-open-supermarket-franchise-in-sambhal",
    siteName: "The Buyzaar Mart",
    images: [
      {
        url: "https://www.thebuyzaarmart.com/images/buyzaar-logo.png",
        width: 1200,
        height: 630,
        alt: "How to Open a Supermarket Franchise in Sambhal | The Buyzaar Mart",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Open a Supermarket Franchise in Sambhal | The Buyzaar Mart",
    description:
      "Learn how to open a supermarket franchise in Sambhal with The Buyzaar Mart. Compare Mini, Super and Hyper Mart totals, see what's included, licences, location tips and the step-by-step process.",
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