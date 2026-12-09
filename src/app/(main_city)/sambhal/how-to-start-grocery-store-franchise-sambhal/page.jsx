import React from "react";
import Banner from "./Banner";
import Content from "./Content";
import Services from "@/app/components/Services";


export const metadata = {
  title: "How to Start a Grocery Store Franchise in Sambhal | The Buyzaar Mart",
  description:
    "Learn how to start a grocery store franchise in Sambhal with The Buyzaar Mart. Follow the planning checklist, licences, store setup, staffing, launch steps, total investment and support details.",
  keywords: [
    "how to start grocery store franchise sambhal",
    "grocery store franchise sambhal",
    "start grocery store in sambhal",
    "grocery franchise in sambhal",
    "buyzaar mart grocery franchise",
    "open grocery store franchise",
    "grocery store licence FSSAI",
    "shop act licence grocery",
    "mini mart franchise sambhal",
    "super mart franchise",
    "hyper mart franchise",
    "FOCM grocery franchise",
    "FOCO grocery franchise",
    "grocery franchise checklist",
    "grocery store setup",
    "POS billing grocery store",
    "neighbourhood grocery franchise",
    "organised grocery retail",
    "grocery franchise uttar pradesh",
    "grocery store launch plan",
    "franchise enquiry grocery",
    "best grocery franchise to start in sambhal",
  ],
  alternates: {
    canonical:
      "https://www.thebuyzaarmart.com/sambhal/how-to-start-grocery-store-franchise-sambhal",
  },
  openGraph: {
    title: "How to Start a Grocery Store Franchise in Sambhal | The Buyzaar Mart",
    description:
      "Learn how to start a grocery store franchise in Sambhal with The Buyzaar Mart. Follow the planning checklist, licences, store setup, staffing, launch steps, total investment and support details.",
    url: "https://www.thebuyzaarmart.com/sambhal/how-to-start-grocery-store-franchise-sambhal",
    siteName: "The Buyzaar Mart",
    images: [
      {
        url: "https://www.thebuyzaarmart.com/images/buyzaar-logo.png",
        width: 1200,
        height: 630,
        alt: "How to Start a Grocery Store Franchise in Sambhal | The Buyzaar Mart",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Start a Grocery Store Franchise in Sambhal | The Buyzaar Mart",
    description:
      "Learn how to start a grocery store franchise in Sambhal with The Buyzaar Mart. Follow the planning checklist, licences, store setup, staffing, launch steps, total investment and support details.",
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