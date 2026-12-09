import React from "react";
import CityInternalLinks from "@/app/components/CityInternalLinks";
import FranchiseEnquiryForm from "@/app/components/FranchiseEnquiryForm";

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Mart Franchise Starting Around ₹18.5 Lakh in Sambhal | The Buyzaar Mart",
  description:
    "Searching for a mart franchise starting ₹18.5 lakh in Sambhal? See today's starting total of about ₹18.5 lakh, what changes the cost, formats, inclusions, payback estimate and how to apply with The Buyzaar Mart.",
  url: "https://www.thebuyzaarmart.com/sambhal/mart-franchise-starting-15-lakh-sambhal",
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
    name: "Buyzaar Mart Franchise Formats in Sambhal",
    itemListElement: [
      {
        "@type": "Offer",
        name: "Mini Mart",
        description:
          "A 600 to 1,000 sq ft mart franchise format for Sambhal, with an estimated starting total of about ₹18.5 lakh and a range of roughly ₹18.5 lakh to ₹26 lakh.",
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
      name: "Can I start a mart franchise in Sambhal from ₹18.5 lakh?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The current Mini Mart estimate starts around ₹18.5 lakh; confirm your case with the team.",
      },
    },
    {
      "@type": "Question",
      name: "What is the starting total today?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "About ₹18.5 lakh for a 600 sq ft Mini Mart, within a range of roughly ₹18.5–26 lakh.",
      },
    },
    {
      "@type": "Question",
      name: "What changes the total?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Store area, city, premises condition and scope of the setup.",
      },
    },
    {
      "@type": "Question",
      name: "What does the total include?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Store setup, interiors, 1,000+ products, POS software, marketing support and an account manager.",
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
              Mart Franchise Starting ₹18.5 lakh in Sambhal: Today&apos;s Entry
              Point with The Buyzaar Mart
            </h1>

            <h2 className="text-xl font-medium text-gray-900 sm:text-2xl">
              What a &quot;Starting&quot; Figure Really Tells You
            </h2>

            <ul className="list-disc space-y-2 pl-6">
              <li>
                It marks the entry point, not the final bill: A starting figure
                shows the lowest total for the smallest practical store, and
                your own total depends on your shop&apos;s size, city and scope.
              </li>
              
              <li>
                People search with a budget in mind: Many people in Sambhal type
                a number into search because they want to know quickly whether a
                branded mart fits their funds.
              </li>
              <li>
                Use today&apos;s numbers for planning: Build your budget around
                the current calculator estimate rather than older figures you may
                see elsewhere.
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
                Three store formats: Mini Mart, Super Mart and Hyper Mart give
                you a choice of size that matches your shop and local demand.
              </li>
              <li>
                Certified and well-sourced: The business works with FSSAI, GST
                and MSME certifications and 50+ FMCG partnerships.
              </li>
            </ul>

            <h2 className="text-xl font-medium text-gray-900 sm:text-2xl">
              The Current Starting Total
            </h2>

            <ul className="list-disc space-y-2 pl-6">
              <li>
                Mini Mart starting estimate: The updated website shows an
                estimated setup investment of about ₹18.5 lakh at 600 sq ft for
                the Mini Mart.
              </li>
              <li>
                Mini Mart range: The format falls in roughly the ₹18.5 lakh to
                ₹26 lakh range for stores of about 600–1,000 sq ft.
              </li>
              <li>
                Payback estimate: For this Mini Mart example, the site estimates
                a payback period of roughly 18 to 24 months, which is an
                estimate and not a guarantee.
              </li>
              <li>
                Numbers may vary: Final figures may shift slightly depending on
                city, store condition and scope, so ask for a written quote for
                your shop.
              </li>
            </ul>

            <h2 className="text-xl font-medium text-gray-900 sm:text-2xl">
              What Moves the Total Up or Down
            </h2>

            <h3 className="font-medium text-gray-900">Store Area</h3>

            <ul className="list-disc space-y-2 pl-6">
              <li>
                Bigger shop, bigger total: The calculator shows the estimate
                rising as you move from 600 sq ft toward 1,000 sq ft and beyond.
              </li>
              <li>
                Format changes at larger sizes: Beyond the Mini Mart range, the
                store moves into Super Mart or Hyper Mart territory with higher
                totals.
              </li>
            </ul>

            <h3 className="font-medium text-gray-900">City and Location</h3>

            <ul className="list-disc space-y-2 pl-6">
              <li>
                Local conditions matter: Costs can differ by city and by how
                ready your premises are for a store build.
              </li>
              <li>
                Premises condition: A shop that needs more preparation work can
                raise the scope and the total.
              </li>
            </ul>

            <h3 className="font-medium text-gray-900">Scope of the Store</h3>

            <ul className="list-disc space-y-2 pl-6">
              <li>
                Range and fit-out: The extent of setup affects the final figure,
                which is why the website says final numbers may vary slightly.
              </li>
              <li>
                Ask for the inclusions list: Always request a written list of
                what your total covers.
              </li>
            </ul>

            <h2 className="text-xl font-medium text-gray-900 sm:text-2xl">
              Format Options at a Glance
            </h2>

            <h3 className="font-medium text-gray-900">Mini Mart</h3>

            <ul className="list-disc space-y-2 pl-6">
              <li>
                Entry format: Roughly 600–1,000 sq ft, suited to colonies, local
                markets and compact shops.
              </li>
              <li>
                Total range: Roughly ₹18.5 lakh to ₹26 lakh.
              </li>
            </ul>

            <h3 className="font-medium text-gray-900">Super Mart</h3>

            <ul className="list-disc space-y-2 pl-6">
              <li>
                Mid-sized format: A larger floor with a wider assortment for
                bigger baskets.
              </li>
              <li>
                Total range: Roughly ₹27 lakh to ₹76 lakh.
              </li>
            </ul>

            <h3 className="font-medium text-gray-900">Hyper Mart</h3>

            <ul className="list-disc space-y-2 pl-6">
              <li>
                Large destination store: Built for high-footfall commercial
                corridors.
              </li>
              <li>
                Total range: Roughly ₹77 lakh to ₹2 crore.
              </li>
            </ul>

            <h2 className="text-xl font-medium text-gray-900 sm:text-2xl">
              What the Starting Total Includes
            </h2>

            <ul className="list-disc space-y-2 pl-6">
              <li>
                Complete store setup: The brand manages the full build so your
                store opens ready for customers.
              </li>
              <li>
                Premium interior design: Racking, lighting, signage and category
                zones create a clean, professional look.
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
                setup and the first months.
              </li>
              <li>
                Fee terms to read: Franchise and software fees include 18% GST,
                and the security deposit is refundable or adjustable as an
                operational buffer, so review these in your agreement.
              </li>
            </ul>

            <h2 className="text-xl font-medium text-gray-900 sm:text-2xl">
              Is the Entry Format Right for You
            </h2>

            <ul className="list-disc space-y-2 pl-6">
              <li>
                Good fit if you are starting small: The Mini Mart suits
                first-time owners who want a branded store without the
                complexity of a large format.
              </li>
              <li>
                Good fit for compact shops: If your shop is around 600–1,000 sq
                ft, this is the natural format to explore.
              </li>
              <li>
                Check your catchment: A strong residential area or market nearby
                matters more than store size alone.
              </li>
              <li>
                Consider your time: Think about how many hours per week you can
                give, because that shapes which franchise model works best.
              </li>
              <li>
                Plan for growth: Owners who stabilise their first store can
                consider expanding later with more outlets.
              </li>
            </ul>

            <h2 className="text-xl font-medium text-gray-900 sm:text-2xl">
              Common Myths About Starting Prices
            </h2>

            <ul className="list-disc space-y-2 pl-6">
              <li>
                Myth: The starting price is the total you will pay. The starting
                figure is for the smallest estimate, and your shop&apos;s size
                and scope can raise it.
              </li>
              <li>
                Myth: Setup is the only cost to plan for. You also need working
                capital for stock top-ups, staff and daily expenses during the
                early months.
              </li>
              <li>
                Myth: Payback is fixed. The 18–24 month figure is an estimate
                and actual results depend on location, service and competition.
              </li>
              <li>
                Myth: Any shop will work. The location must pass the
                team&apos;s feasibility check for footfall, competition and
                visibility.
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
                Match to your schedule: Choose the model that fits the time you
                can realistically give.
              </li>
              <li>
                Get terms in writing: Make sure responsibilities and revenue
                terms are clearly stated in the agreement.
              </li>
            </ul>

            <h2 className="text-xl font-medium text-gray-900 sm:text-2xl">
              Step-by-Step: How to Start Your Mart Franchise in Sambhal
            </h2>

            <h3 className="font-medium text-gray-900">
              Step 1: Set Your Budget
            </h3>

            <ul className="list-disc space-y-2 pl-6">
              <li>
                Plan with the current figure: Use ₹18.5 lakh as your starting
                reference for a 600 sq ft Mini Mart.
              </li>
              <li>
                Keep reserves: Hold working capital beyond the setup amount for
                the early months.
              </li>
            </ul>

            <h3 className="font-medium text-gray-900">
              Step 2: Try the Calculator
            </h3>

            <ul className="list-disc space-y-2 pl-6">
              <li>
                Enter your area: The calculator accepts sizes from 600 sq ft up
                to 8,000 sq ft and shows the matching format and estimate.
              </li>
              <li>
                Test different sizes: See how the total changes as your area
                grows.
              </li>
            </ul>

            <h3 className="font-medium text-gray-900">
              Step 3: Submit Your Enquiry
            </h3>

            <ul className="list-disc space-y-2 pl-6">
              
              <li>
                Be open about your budget: The team can guide you better when
                they know your real limits.
              </li>
            </ul>

            <h3 className="font-medium text-gray-900">
              Step 4: Location Survey
            </h3>

            <ul className="list-disc space-y-2 pl-6">
              <li>
                Share property details: Provide the address, area, frontage
                photos and ownership or rent papers.
              </li>
              <li>
                Site assessment: The team reviews footfall, nearby households,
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
                responsibilities, renewal terms and exit conditions before
                signing.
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
                Training: You and your staff learn billing, inventory, stock
                rotation and customer service.
              </li>
              <li>
                Launch: Local marketing support builds early footfall around the
                store.
              </li>
            </ul>

            <h2 className="text-xl font-medium text-gray-900 sm:text-2xl">
              Choosing a Location for Your Mart in Sambhal
            </h2>

            <ul className="list-disc space-y-2 pl-6">
              <li>
                Busy market roads: High-traffic stretches bring steady
                walk-ins, though rent and competition should be compared.
              </li>
              <li>
                Residential colonies: Large neighbourhoods give dependable
                weekly and monthly shoppers.
              </li>
              <li>
                Visible ground-floor entrance: Clear signage and simple access
                help people notice and enter.
              </li>
              <li>
                Near daily movement: Spots close to schools, clinics, bus routes
                and offices raise visibility and repeat visits.
              </li>
              <li>
                Right-sized space: Choose a shop that fits your catchment rather
                than one that sits half empty.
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
                agreement.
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
              Planning Your Mart&apos;s Product Range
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
                coffee and soft drinks add frequent small purchases.
              </li>
              <li>
                Personal and home care: Soaps, shampoos, detergents and cleaning
                products raise the value of each bill.
              </li>
            </ul>

            <h2 className="text-xl font-medium text-gray-900 sm:text-2xl">
              Running the Mart in the First Few Months
            </h2>

            <ul className="list-disc space-y-2 pl-6">
              <li>
                Review sales weekly: Use billing reports to spot fast and slow
                movers, reorder early and avoid dead stock.
              </li>
              <li>
                Rotate stock strictly: Sell older packs first to keep shelves
                fresh and expiry losses low.
              </li>
              <li>
                Use your account manager: Ask for help with stock planning,
                displays and local promotions.
              </li>
              <li>
                Collect feedback: Ask regular shoppers what they want and adjust
                your range.
              </li>
              <li>
                Protect trust: Honest billing, fair pricing and clean shelves
                matter most in a smaller market.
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
                  1. Can I start a mart franchise in Sambhal from ₹18.5 lakh?
                </h3>
                <p className="mt-2">
                  The current Mini Mart estimate starts around ₹18.5 lakh;
                  confirm your case with the team.
                </p>
              </div>

              <div>
                <h3 className="font-medium text-gray-900">
                  2. What is the starting total today?
                </h3>
                <p className="mt-2">
                  About ₹18.5 lakh for a 600 sq ft Mini Mart, within a range of
                  roughly ₹18.5–26 lakh.
                </p>
              </div>

              <div>
                <h3 className="font-medium text-gray-900">
                  3. What changes the total?
                </h3>
                <p className="mt-2">
                  Store area, city, premises condition and scope of the setup.
                </p>
              </div>

              <div>
                <h3 className="font-medium text-gray-900">
                  4. What does the total include?
                </h3>
                <p className="mt-2">
                  Store setup, interiors, 1,000+ products, POS software,
                  marketing support and an account manager.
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
            currentSlug="/sambhal/mart-franchise-starting-15-lakh-sambhal"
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