import React from "react";
import Content from "./Content";

export const metadata = {
  // ✅ TITLE
  title: "Supermarket Franchise in Aligarh |  Buyzaar Mart",

  // ✅ DESCRIPTION
  description:
    "Own a Buyzaar Mart franchise in Aligarh from ₹18,50,000. Build a profitable supermarket business with full support, training, and limited-area franchise access.",

  keywords: [
    "supermarket franchise in Aligarh",
    "franchise opportunity in Aligarh",
    "grocery store franchise Aligarh",
    "Buyzaar Mart franchise Aligarh",
    "Buyzaar Mart dealership Aligarh",
    "franchise investment Aligarh",
    "supermarket franchise cost Aligarh",
    "best franchise to buy in Aligarh",
    "profitable business opportunity Aligarh",
    "supermarket franchise Marris Road Aligarh",
    "grocery franchise Ramghat Road Aligarh",
    "retail franchise Civil Lines Aligarh",
    "franchise business Sasni Gate Aligarh",
    "supermarket franchise Medical Road Aligarh",
    "grocery franchise Sir Syed Nagar Aligarh",
    "retail franchise opportunity Aligarh",
    "franchise business in Aligarh UP",
    "FOCM franchise Aligarh",
    "FOCO franchise Aligarh",
    "passive franchise investment Aligarh",
  ],

  alternates: {
    canonical: "https://www.thebuyzaarmart.com/cities/aligarh",
  },

  openGraph: {
    title: "Franchise in Aligarh | Buyzaar Mart Supermarket",
    description:
      "Start a supermarket business in Aligarh from ₹15.25L with Buyzaar Mart. Full operational support, trusted retail model, and limited franchise availability.",
    url: "https://www.thebuyzaarmart.com/cities/aligarh",
    siteName: "The Buyzaar Mart",
    images: [
      {
        url: "https://www.thebuyzaarmart.com/images/buyzaar-logo.png",
        width: 1200,
        height: 630,
        alt: "Buyzaar Mart Supermarket Franchise Opportunity in Aligarh",
      },
    ],
    locale: "en_IN",
    type: "website",
  },

  // ✅ TWITTER
  twitter: {
    card: "summary_large_image",
    title: "Supermarket Franchise in Aligarh | Buyzaar Mart",
    description:
      "Own a Buyzaar Mart supermarket franchise in Aligarh from ₹15.25L. Full training, setup, and operational support. Apply for limited slots.",
    images: ["https://www.thebuyzaarmart.com/images/buyzaar-logo.png"],
  },

  // ✅ ROBOTS
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
    },
  },

  // ✅ FAVICON
  icons: {
    icon: "/images/buyzaar-logo.png",
  },
};

export default function Page() {
  return <Content />;
}