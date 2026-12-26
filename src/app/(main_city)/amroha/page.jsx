import React from "react";
import Content from "./Content";

export const metadata = {
  // ✅ TITLE
  title: "Supermarket Franchise in Amroha |  Buyzaar Mart",

  // ✅ DESCRIPTION
  description:
    "Own a Buyzaar Mart franchise in Amroha from ₹18,50,000. Build a profitable supermarket business with full support, training, and limited-area franchise access.",

  keywords: [
    "supermarket franchise in Amroha",
    "franchise opportunity in Amroha",
    "grocery store franchise Amroha",
    "Buyzaar Mart franchise Amroha",
    "Buyzaar Mart dealership Amroha",
    "franchise investment Amroha",
    "supermarket franchise cost Amroha",
    "best franchise to buy in Amroha",
    "profitable business opportunity Amroha",
    "supermarket franchise Civil Lines Amroha",
    "grocery franchise Hasanpur Road Amroha",
    "retail franchise Gajraula Road Amroha",
    "franchise business Moradabad Road Amroha",
    "supermarket franchise Garhmukteshwar Road Amroha",
    "grocery franchise Joya Road Amroha",
    "retail franchise opportunity Amroha",
    "franchise business in Amroha UP",
    "FOCM franchise Amroha",
    "FOCO franchise Amroha",
    "passive franchise investment Amroha",
  ],

  alternates: {
    canonical: "https://www.thebuyzaarmart.com/cities/amroha",
  },

  openGraph: {
    title: "Franchise in Amroha | Buyzaar Mart Supermarket",
    description:
      "Start a supermarket business in Amroha from ₹15.25L with Buyzaar Mart. Full operational support, trusted retail model, and limited franchise availability.",
    url: "https://www.thebuyzaarmart.com/cities/amroha",
    siteName: "The Buyzaar Mart",
    images: [
      {
        url: "https://www.thebuyzaarmart.com/images/buyzaar-logo.png",
        width: 1200,
        height: 630,
        alt: "Buyzaar Mart Supermarket Franchise Opportunity in Amroha",
      },
    ],
    locale: "en_IN",
    type: "website",
  },

  // ✅ TWITTER
  twitter: {
    card: "summary_large_image",
    title: "Supermarket Franchise in Amroha | Buyzaar Mart",
    description:
      "Own a Buyzaar Mart supermarket franchise in Amroha from ₹15.25L. Full training, setup, and operational support. Apply for limited slots.",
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