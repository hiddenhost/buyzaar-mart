import React from "react";
import CityInternalLinks from "@/app/components/CityInternalLinks";
import FranchiseEnquiryForm from "@/app/components/FranchiseEnquiryForm";

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Mart Franchise Above ₹18.5 lakh in Sambhal | The Buyzaar Mart",
  description:
    "Planning a mart franchise above ₹18.5 lakh in Sambhal? Compare Mini, Super and Hyper Mart totals from ₹18.5 lakh, see what's included, payback estimate, licences and how to apply with The Buyzaar Mart.",
  url: "https://www.thebuyzaarmart.com/sambhal/mart-franchise-above-15-lakh-sambhal",
  telephone: "+919217991727",
  email: "info@thebuyzaarmart.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "D-43, Third Floor, Sector-6, Noida-201301",
    addressLocality: "Noida",
    addressRegion: "Uttar Pradesh",
    addressCountry: "IN",
  },
  areaServed: {
    "@type": "City",
    name: "Sambhal",
  },
  openingHours: "Mo-Sa 09:00-19:00",
  priceRange: "₹₹",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Buyzaar Mart Franchise Formats Above ₹18.5 lakh in Sambhal",
    itemListElement: [
      {
        "@type": "Offer",
        name: "Mini Mart",
        description:
          "A 600 to 1,000 sq ft mart franchise format for Sambhal, with an estimated total investment of ₹18.5 lakh to ₹26 lakh.",
      },
      {
        "@type": "Offer",
        name: "Super Mart",
        description:
          "A larger mart franchise format for Sambhal, with an estimated total investment of ₹27 lakh to ₹76 lakh.",
      },
      {
        "@type": "Offer",
        name: "Hyper Mart",
        description:
          "A large-format mart franchise for Sambhal, with an estimated total investment of ₹77 lakh to ₹2 crore.",
      },
    ],
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What mart franchise options are above ₹18.5 lakh in Sambhal?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Mini Mart, Super Mart and Hyper Mart, with totals from about ₹18.5 lakh upward.",
      },
    },
    {
      "@type": "Question",
      name: "What is the total investment by format?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Mini Mart ₹18.5–26 lakh, Super Mart ₹27–76 lakh, Hyper Mart ₹77 lakh–2 crore.",
      },
    },
    {
      "@type": "Question",
      name: "What does the investment include?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Store setup, interiors, 1,000+ products, POS software, marketing support and an account manager.",
      },
    },
    {
      "@type": "Question",
      name: "Which format should I choose?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Pick by your shop size, catchment and the time you can give, not by budget alone.",
      },
    },
    {
      "@type": "Question",
      name: "Is the payback period guaranteed?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. The site shows about 18–24 months for a Mini Mart example, as an estimate only.",
      },
    },
    {
      "@type": "Question",
      name: "Which licences are needed?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "FSSAI, GST and a local trade or Shop Act licence.",
      },
    },
  ],
};

const Content = () => {
  return (
    <div className="min-h-screen bg-white pt-0">
      <script
        key="local-business-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessSchema).replace(
            /</g,
            "\\u003c",
          ),
        }}
      />

      <script
        key="faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
      />

      <div className="flex flex-col lg:flex-row">
        <div className="order-1 flex-1 px-4 py-0 sm:px-8 md:px-16 lg:order-1">
          <div className="max-w-4xl space-y-4 font-serif font-medium leading-relaxed text-gray-700">
            <h1 className="mt-8 text-2xl font-medium text-gray-900 sm:text-3xl">
              Mart Franchise Above ₹18.5 lakh in Sambhal with The Buyzaar Mart
            </h1>

            <h2 className="text-xl font-medium text-gray-900 sm:text-2xl">
              What &quot;Above ₹18.5 lakh&quot; Means for a Mart Franchise Today
            </h2>

            <ul className="list-disc space-y-2 pl-6">
              <li>
                A mid-to-higher budget search: People searching for a mart
                franchise above ₹18.5 lakh usually want a bigger or better-equipped
                store, not just the smallest entry option.
              </li>
              <li>
                All current formats sit above this mark: On the updated website,
                the Mini Mart starts at an estimated ₹18.5 lakh for 600 sq ft,
                so every format The Buyzaar Mart offers is above ₹18.5 lakh.
              </li>
              <li>
                Three levels to choose from: Mini Mart, Super Mart and Hyper
                Mart cover a wide spread of budgets, from roughly ₹18.5 lakh to
                ₹2 crore.
              </li>
              <li>
                Use the live calculator: The store size calculator on the
                website gives an up-to-date estimate for your area, so treat it
                as the reference for your planning.
              </li>
            </ul>

            <h2 className="text-xl font-medium text-gray-900 sm:text-2xl">
              About The Buyzaar Mart
            </h2>

            <ul className="list-disc space-y-2 pl-6">
              <li>
                Neighbourhood mart brand: The Buyzaar Mart is an organised
                grocery and FMCG retail brand headquartered in Noida, Uttar
                Pradesh, focused on daily-need products at value prices.
              </li>
              <li>
                Brand promise: The tagline &quot;अपना बाजार – बचत का साथ,
                Quality की बात&quot; reflects its focus on customer savings and
                dependable quality.
              </li>
              <li>
                Certified and well-sourced: The business works with FSSAI, GST
                and MSME certifications and 50+ FMCG partnerships.
              </li>
              <li>
                Standard store model: Outlets follow consistent layout,
                assortment and workflow standards, which helps keep quality
                uniform.
              </li>
            </ul>

            <h2 className="text-xl font-medium text-gray-900 sm:text-2xl">
              Total Investment by Format
            </h2>

            <h3 className="font-medium text-gray-900">
              Mini Mart at the Higher End
            </h3>

            <ul className="list-disc space-y-2 pl-6">
              <li>
                Total range: Roughly ₹18.5 lakh to ₹26 lakh, starting at an
                estimated ₹18.5 lakh for 600 sq ft.
              </li>
              <li>
                Store size: Covers roughly 600–1,000 sq ft, and the total rises
                as your area grows toward the upper end.
              </li>
              <li>
                Who it suits: Owners who want a branded neighbourhood store in a
                residential colony or local market with manageable operations.
              </li>
            </ul>

            <h3 className="font-medium text-gray-900">Super Mart</h3>

            <ul className="list-disc space-y-2 pl-6">
              <li>
                Total range: Roughly ₹27 lakh to ₹76 lakh, depending on store
                area.
              </li>
              <li>
                Bigger range, bigger baskets: A larger floor supports a wider
                assortment and more category zones for full monthly shopping.
              </li>
              <li>
                Who it suits: Owners with a bigger shop on a busier road or
                market junction.
              </li>
            </ul>

            <h3 className="font-medium text-gray-900">Hyper Mart</h3>

            <ul className="list-disc space-y-2 pl-6">
              <li>
                Total range: Roughly ₹77 lakh to ₹2 crore, depending on size and
                location.
              </li>
              <li>
                Destination store: Designed for high-footfall commercial
                corridors and one-stop family shopping.
              </li>
              <li>
                Who it suits: Experienced or well-funded owners with a large
                property and strong working capital.
              </li>
            </ul>

            <h3 className="font-medium text-gray-900">Payback Estimate</h3>

            <ul className="list-disc space-y-2 pl-6">
              <li>
                Website estimate: For the Mini Mart example, the site shows a
                payback period of roughly 18 to 24 months, which is an estimate
                and not a guarantee.
              </li>
              <li>
                Figures can vary: Final numbers may change slightly based on
                city, store condition and scope.
              </li>
            </ul>

            <h2 className="text-xl font-medium text-gray-900 sm:text-2xl">
              What the Investment Includes
            </h2>

            <ul className="list-disc space-y-2 pl-6">
              <li>
                Complete store setup: The brand manages the full build so your
                store opens ready for customers.
              </li>
              <li>
                Premium interior design: Racking, lighting, signage and category
                zones give a clean, professional look.
              </li>
              <li>
                Opening stock of 1,000+ products: The store opens stocked across
                grocery, FMCG, dairy, packaged food and household categories.
              </li>
              <li>
                POS billing software: Fast billing, inventory tracking and daily
                reports are part of the setup.
              </li>
              <li>
                Marketing support: Launch promotion helps introduce the store to
                nearby households.
              </li>
              <li>
                Dedicated account manager: A named contact guides you through
                setup and early operations.
              </li>
              <li>
                Fee terms to read: Franchise and software fees include 18% GST,
                and the security deposit is refundable or adjustable as an
                operational buffer, so review these in your agreement.
              </li>
            </ul>

            <h2 className="text-xl font-medium text-gray-900 sm:text-2xl">
              Which Budget Level Fits Your Situation
            </h2>

            <h3 className="font-medium text-gray-900">
              If You Are Planning Around ₹18.5–26 Lakh
            </h3>

            <ul className="list-disc space-y-2 pl-6">
              <li>
                Choose the Mini Mart: It fits a compact shop and keeps stock
                handling and staffing simple.
              </li>
              <li>
                Best for: First-time owners, shop owners converting existing
                space and those starting with a single outlet.
              </li>
            </ul>

            <h3 className="font-medium text-gray-900">
              If You Are Planning Around ₹27–76 Lakh
            </h3>

            <ul className="list-disc space-y-2 pl-6">
              <li>
                Choose the Super Mart: It suits a larger shop and a bigger
                catchment with higher daily footfall.
              </li>
              <li>
                Best for: Owners with property on a busy road who can manage a
                larger team and stock.
              </li>
            </ul>

            <h3 className="font-medium text-gray-900">
              If You Are Planning ₹77 Lakh and Above
            </h3>

            <ul className="list-disc space-y-2 pl-6">
              <li>
                Choose the Hyper Mart: It gives the widest range for
                destination-style shopping.
              </li>
              <li>
                Best for: Well-funded owners ready to manage a large store and
                keep substantial working capital.
              </li>
            </ul>

            <h3 className="font-medium text-gray-900">Choosing Wisely</h3>

            <ul className="list-disc space-y-2 pl-6">
              <li>
                Match store size to demand: A bigger budget does not guarantee
                better results, because the store should fit the local
                catchment.
              </li>
              <li>
                Be honest about management time: Larger formats need more staff,
                stock and decisions every day.
              </li>
              <li>
                Start smaller if unsure: Beginning with a smaller format and
                growing later can reduce early risk.
              </li>
            </ul>

            <h2 className="text-xl font-medium text-gray-900 sm:text-2xl">
              Why a Higher Investment Needs Careful Planning
            </h2>

            <ul className="list-disc space-y-2 pl-6">
              <li>
                More stock to manage: Larger stores hold more products, so good
                tracking and reordering matter even more.
              </li>
              <li>
                Bigger working capital needs: Staff, electricity, rent and
                replenishment costs grow with store size, so keep reserves
                beyond the setup amount.
              </li>
              <li>
                Longer ramp-up: Larger stores may take time to build footfall
                and reach steady sales.
              </li>
              <li>
                Higher cost of mistakes: A poor location or oversized format is
                more expensive to correct, so survey carefully before
                committing.
              </li>
            </ul>

            <h2 className="text-xl font-medium text-gray-900 sm:text-2xl">
              Franchise Models: How Involved Will You Be
            </h2>

            <ul className="list-disc space-y-2 pl-6">
              <li>
                Two models offered: The Buyzaar Mart offers FOCM and FOCO, which
                differ mainly in how much you personally take part in daily
                operations.
              </li>
              <li>
                Ask for specifics: Confirm who manages staffing, ordering,
                billing and supervision, and how earnings are calculated under
                each model.
              </li>
              <li>
                Bigger stores, bigger decisions: If you choose a larger format,
                think about how much time you can realistically give each week.
              </li>
              <li>
                Get terms in writing: Make sure responsibilities and revenue
                terms are clearly written into the agreement.
              </li>
            </ul>

            <h2 className="text-xl font-medium text-gray-900 sm:text-2xl">
              Step-by-Step: How to Open a Mart Franchise Above ₹18.5 lakh in
              Sambhal
            </h2>

            <h3 className="font-medium text-gray-900">
              Step 1: Decide Your Budget and Space
            </h3>

            <ul className="list-disc space-y-2 pl-6">
              <li>
                Fix your limit: Decide your total investment and the reserve you
                can keep for the early months.
              </li>
              <li>
                Measure your shop: Note total area, frontage, floor level,
                ceiling height and power supply.
              </li>
            </ul>

            <h3 className="font-medium text-gray-900">
              Step 2: Use the Calculator
            </h3>

            <ul className="list-disc space-y-2 pl-6">
              <li>
                Enter your area: The calculator accepts sizes from 600 sq ft up
                to 8,000 sq ft and shows the matching format and estimate.
              </li>
              <li>
                Compare scenarios: See how the total changes at different sizes
                to find the right fit.
              </li>
            </ul>

            <h3 className="font-medium text-gray-900">
              Step 3: Submit Your Enquiry
            </h3>

            <ul className="list-disc space-y-2 pl-6">
              
              <li>
                Share your preferences: Mention your preferred model so the team
                can guide the discussion.
              </li>
            </ul>

            <h3 className="font-medium text-gray-900">
              Step 4: Discussion and Location Survey
            </h3>

            <ul className="list-disc space-y-2 pl-6">
              <li>
                Talk to the team: They review your background, investment
                readiness and the involvement level you want.
              </li>
              <li>
                Site assessment: Share the address, area, frontage photos and
                ownership or rent papers so the team can study footfall,
                competition and visibility.
              </li>
            </ul>

            <h3 className="font-medium text-gray-900">
              Step 5: Licences and Compliance
            </h3>

            <ul className="list-disc space-y-2 pl-6">
              <li>
                FSSAI registration: Mandatory for any store selling packaged
                food and grocery products.
              </li>
              <li>
                GST registration: Required for billing and tax compliance.
              </li>
              <li>
                Local trade or Shop Act licence: Arrange this with the municipal
                authority so the store can legally operate in Sambhal.
              </li>
              <li>
                Safety checks for larger stores: Confirm any local fire or
                safety requirements for bigger premises.
              </li>
            </ul>

            <h3 className="font-medium text-gray-900">
              Step 6: KYC and Franchise Agreement
            </h3>

            <ul className="list-disc space-y-2 pl-6">
              <li>
                Verification: Complete identity and address checks along with
                legal formalities.
              </li>
              <li>
                Read every clause: Understand fees, revenue arrangement,
                responsibilities, renewal terms and exit conditions, and take
                independent advice if you wish.
              </li>
            </ul>

            <h3 className="font-medium text-gray-900">
              Step 7: Setup, Training and Launch
            </h3>

            <ul className="list-disc space-y-2 pl-6">
              <li>
                Build and stock: The brand plans interiors and signage, places
                opening stock and installs POS billing software.
              </li>
              <li>
                Staff training: You and your team learn billing, inventory,
                stock rotation and customer service.
              </li>
              <li>
                Launch: Local marketing support builds early footfall around the
                store.
              </li>
            </ul>

            <h2 className="text-xl font-medium text-gray-900 sm:text-2xl">
              Choosing the Right Location in Sambhal
            </h2>

            <ul className="list-disc space-y-2 pl-6">
              <li>
                High-footfall roads: Busy market stretches give larger formats
                the visibility they need, though rent and competition should be
                compared carefully.
              </li>
              <li>
                Dense residential belts: Many nearby households create
                dependable weekly and monthly shoppers.
              </li>
              <li>
                Parking and access: Larger stores attract bigger baskets, so
                easy entry and two-wheeler parking matter more.
              </li>
              <li>
                Ground-floor presence: Easy access suits all age groups,
                including elderly shoppers and families with children.
              </li>
              <li>
                Near daily movement: Locations close to schools, clinics, bus
                routes and offices raise visibility and repeat visits.
              </li>
            </ul>

            <h2 className="text-xl font-medium text-gray-900 sm:text-2xl">
              Documents to Keep Ready
            </h2>

            <ul className="list-disc space-y-2 pl-6">
              <li>
                Identity and address proof: Aadhaar, PAN and address proof for
                KYC verification.
              </li>
              <li>
                Property documents: Ownership papers or a valid rent or lease
                agreement for the premises.
              </li>
              <li>
                Business bank account: A current account helps with supplier
                payments, billing records and compliance.
              </li>
              <li>
                Existing registrations: Keep GST or other registration copies
                ready if you already hold them.
              </li>
            </ul>

            <h2 className="text-xl font-medium text-gray-900 sm:text-2xl">
              Planning the Product Range
            </h2>

            <ul className="list-disc space-y-2 pl-6">
              <li>
                Daily staples: Atta, rice, pulses, oils, sugar, salt and spices
                anchor every basket and bring customers back weekly.
              </li>
              <li>
                Dairy and everyday items: Milk products, bread and daily-use
                goods create regular morning and evening footfall.
              </li>
              <li>
                Packaged food and beverages: Biscuits, namkeen, noodles, tea,
                coffee and soft drinks drive frequent small purchases.
              </li>
              <li>
                Personal and home care: Soaps, shampoos, detergents and cleaning
                products raise the value of each bill.
              </li>
              <li>
                Display with care: Keep fast sellers at eye level, group related
                products and place small items near billing.
              </li>
            </ul>

            <h2 className="text-xl font-medium text-gray-900 sm:text-2xl">
              Running a Larger Mart Day to Day
            </h2>

            <ul className="list-disc space-y-2 pl-6">
              <li>
                Daily opening routine: Refill shelves, clean floors and confirm
                billing works before customers arrive.
              </li>
              <li>
                Strict stock rotation: Sell older packs first to keep shelves
                fresh and expiry losses low.
              </li>
              <li>
                Weekly data review: Use billing reports to spot fast and slow
                movers, reorder early and avoid dead stock.
              </li>
              <li>
                Lean on your account manager: Ask for help with stock planning,
                displays and local promotions.
              </li>
              <li>
                Protect trust: Honest billing, fair pricing and clean aisles
                build loyalty in a smaller market.
              </li>
            </ul>

            <h2 className="text-xl font-medium text-gray-900 sm:text-2xl">
              Support from The Buyzaar Mart
            </h2>

            <ul className="list-disc space-y-2 pl-6">
              <li>
                Pre-launch help: Location survey, store design, agreement
                guidance and opening stock planning.
              </li>
              <li>
                Technology: POS billing and inventory software for clear daily
                visibility.
              </li>
              <li>
                Training: Guidance on operations, hygiene and customer service
                for the owner and staff.
              </li>
              <li>
                Sourcing network: Access to the brand&apos;s FMCG partnerships
                for regular product availability.
              </li>
              <li>
                Growth path: Owners who stabilise their first store can consider
                expanding with more outlets.
              </li>
            </ul>

            <h2 className="text-xl font-medium text-gray-900 sm:text-2xl">
              Common Mistakes to Avoid
            </h2>

            <ul className="list-disc space-y-2 pl-6">
              <li>
                Oversizing the store: Picking a large format without enough local
                demand leads to slow sales and idle stock.
              </li>
              <li>
                Skipping working capital: Larger stores need bigger reserves, so
                don&apos;t spend everything on setup.
              </li>
              <li>
                Late licence work: Start FSSAI, GST and local licence paperwork
                early to avoid launch delays.
              </li>
              <li>
                Not reading the agreement: Know the fee, revenue, renewal and
                exit terms before signing.
              </li>
            </ul>

            <div className="mt-12 rounded-r-lg border-l-4 border-green-500 bg-green-50 p-8">
              <h2 className="mb-4 text-xl font-medium text-gray-900 sm:text-2xl">
                Start Your Branded Mart Franchise Journey in Varanasi
              </h2>

              <p className="mb-4 text-gray-800">
                Varanasi&apos;s daily consumer economy offers one of the most reliable opportunities for a branded retail store.
              </p>

              <p className="mb-4 text-gray-800">
                Join The Buyzaar Mart franchise network and bring your neighborhood a modern daily needs store built on trust, convenience, and professional retail systems.
              </p>

              <p className="mb-4 text-gray-800">
                <span className="font-semibold">Email:</span>{" "}
                <a
                  href="mailto:info@thebuyzaarmart.com"
                  className="font-semibold text-green-600 hover:underline"
                >
                  info@thebuyzaarmart.com
                </a>
              </p>

              <p className="mb-4 text-gray-800">
                <span className="font-semibold">Phone / WhatsApp:</span>{" "}
                <a
                  href="tel:+919217991727"
                  className="font-semibold text-green-600 hover:underline"
                >
                  9217991727
                </a>
              </p>

              <p className="text-gray-800">
                <span className="font-semibold">Business Hours:</span> Monday to Saturday, 09:00 AM – 07:00 PM
              </p>
            </div>

            <h2 className="text-xl font-medium text-gray-900 sm:text-2xl">
              Frequently Asked Questions
            </h2>

            <div className="mt-4 space-y-4">
              <div>
                <h3 className="font-medium text-gray-900">
                  1. What mart franchise options are above ₹18.5 lakh in Sambhal?
                </h3>
                <p className="mt-2">
                  Mini Mart, Super Mart and Hyper Mart, with totals from about
                  ₹18.5 lakh upward.
                </p>
              </div>

              <div>
                <h3 className="font-medium text-gray-900">
                  2. What is the total investment by format?
                </h3>
                <p className="mt-2">
                  Mini Mart ₹18.5–26 lakh, Super Mart ₹27–76 lakh, Hyper Mart ₹77
                  lakh–2 crore.
                </p>
              </div>

              <div>
                <h3 className="font-medium text-gray-900">
                  3. What does the investment include?
                </h3>
                <p className="mt-2">
                  Store setup, interiors, 1,000+ products, POS software,
                  marketing support and an account manager.
                </p>
              </div>

              <div>
                <h3 className="font-medium text-gray-900">
                  4. Which format should I choose?
                </h3>
                <p className="mt-2">
                  Pick by your shop size, catchment and the time you can give,
                  not by budget alone.
                </p>
              </div>

              <div>
                <h3 className="font-medium text-gray-900">
                  5. Is the payback period guaranteed?
                </h3>
                <p className="mt-2">
                  No. The site shows about 18–24 months for a Mini Mart example,
                  as an estimate only.
                </p>
              </div>

              <div>
                <h3 className="font-medium text-gray-900">
                  6. Which licences are needed?
                </h3>
                <p className="mt-2">
                  FSSAI, GST and a local trade or Shop Act licence.
                </p>
              </div>
            </div>
          </div>

          <CityInternalLinks
            city="sambhal"
            currentSlug="/sambhal/mart-franchise-above-15-lakh-sambhal"
          />
        </div>

        <div className="order-2 w-full p-8 lg:order-2 lg:w-[500px]">
          <div className="lg:sticky lg:top-28">
            <FranchiseEnquiryForm />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Content;