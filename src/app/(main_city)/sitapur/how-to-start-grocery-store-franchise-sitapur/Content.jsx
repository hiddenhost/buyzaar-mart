import React from "react";
import CityInternalLinks from "@/app/components/CityInternalLinks";
import FranchiseEnquiryForm from "@/app/components/FranchiseEnquiryForm";

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "How to Start a Grocery Store Franchise in Sitapur",
  description:
    "Learn how to start a grocery store franchise in Sitapur with The Buyzaar Mart: store formats, licences, setup steps, stock planning and launch.",
  url: "https://www.thebuyzaarmart.com/sitapur/how-to-start-grocery-store-franchise-sitapur",
  telephone: "+919217991727",
  email: "info@thebuyzaarmart.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "D-43, Third Floor, Sector-6, Noida-201301",
    addressLocality: "Noida",
    addressRegion: "Uttar Pradesh",
    addressCountry: "IN",
  },
  areaServed: { "@type": "City", name: "Sitapur" },
  openingHours: "Mo-Sa 09:00-19:00",
  priceRange: "₹₹",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How do I start a Buyzaar Mart store in Sitapur?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Submit an inquiry, discuss the model, apply, complete the site survey, sign the agreement and set up the store.",
      },
    },
    {
      "@type": "Question",
      name: "What is the minimum space required?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A Mini Mart needs at least 600 sq ft of carpet area.",
      },
    },
    {
      "@type": "Question",
      name: "What is the total starting investment?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It starts from approximately ₹18.5 lakh. Confirm the final amount for your site.",
      },
    },
    {
      "@type": "Question",
      name: "Can a beginner apply?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Retail experience is not required, and training is provided.",
      },
    },
    {
      "@type": "Question",
      name: "Can I use a rented shop?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Keep a valid rental agreement and obtain company site approval.",
      },
    },
    {
      "@type": "Question",
      name: "What happens to expired or damaged goods?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The company states that it takes them back. Confirm the conditions in writing.",
      },
    },
    {
      "@type": "Question",
      name: "How can I contact the company?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Call +91 9217991727 or email info@thebuyzaarmart.com.",
      },
    },
  ],
};

const h2 = "text-xl font-medium text-gray-900 sm:text-2xl";
const h3 = "font-medium text-gray-900";
const ul = "list-disc space-y-2 pl-6";
const link = "text-green-600 hover:underline";

const Content = () => {
  return (
    <div className="min-h-screen bg-white pt-0">
      <script
        key="local-business-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessSchema).replace(/</g, "\\u003c"),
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
              How to Start a Grocery Store Franchise in Sitapur: A Practical
              Guide
            </h1>
            <ul className={ul}>
              <li>
                Starting a grocery store involves far more than renting a shop
                and filling shelves.
              </li>
              <li>
                You need a suitable property, correct registrations, a planned
                layout, reliable stock and disciplined daily operations.
              </li>
              <li>
                If you want to start a grocery store franchise in Sitapur, The
                Buyzaar Mart offers a structured path from inquiry to launch.
              </li>
              <li>
                This guide takes you through each stage, from early preparation
                to the first 90 days after opening.
              </li>
            </ul>

            <h2 className={h2}>What Is a Grocery Store Franchise?</h2>
            <ul className={ul}>
              <li>
                Business under an established brand: A grocery franchise allows
                you to open a store using a company&apos;s name, identity,
                systems and operating standards under a written agreement,
                instead of designing every process yourself.
              </li>
              <li>
                Guided store setup: The franchise partner receives help with
                site approval, layout, interiors, branding and launch planning,
                which is valuable for someone entering organised retail for the
                first time.
              </li>
              <li>
                Defined responsibilities: The agreement sets out what you and
                the company must handle, including payments, operations, brand
                standards and renewal conditions, so read every clause before
                committing.
              </li>
              <li>
                Room for local understanding: A standard system can still
                reflect local buying habits through suitable pack sizes,
                regional preferences and festival stocking decisions made for
                your store&apos;s catchment.
              </li>
            </ul>

            <h2 className={h2}>Why Choose The Buyzaar Mart in Sitapur?</h2>
            <ul className={ul}>
              <li>
                Friendly neighbourhood concept: The Buyzaar Mart is a
                Noida-headquartered supermarket franchise focused on fairness,
                affordability and convenience, with a store concept designed for
                urban and semi-urban households.
              </li>
              <li>
                Ready business systems: The company offers POS billing, customer
                relationship management, uniform branding and inventory support,
                giving new owners practical tools for organised daily retail.
              </li>
              <li>
                Wide daily-needs range: Grocery, staples, personal care,
                homecare, beverages, snacks and stationery help families finish
                several household purchases during one visit to your store.
              </li>
              <li>
                Compliance credentials: The company website displays FSSAI
                licensing, GST registration and MSME certification, though your
                own outlet will need the applicable registrations in its name.
              </li>
              <li>
                No retail experience required: The company states that
                first-time entrepreneurs can apply, with training and continuing
                operational assistance to help them understand how a modern
                store works.
              </li>
            </ul>

            <h2 className={h2}>Choose Your Operating Model</h2>
            <ul className={ul}>
              <li>
                FOCM model: In a Franchise Owned Company Managed store, you own
                the outlet and bear rent, salaries, electricity and other
                expenses, while the company manages operations, technology,
                training and brand standards.
              </li>
              <li>
                FOCO model: In a Franchise Owned Company Operated store, you
                provide capital and retail space, including any rent, while the
                company handles staffing, daily operations, marketing and supply
                chain.
              </li>
              <li>
                Space difference: FOCO starts from 2,000 square feet, while the
                company&apos;s Mini Mart format begins at 600 square feet, so
                your available property can influence the right choice.
              </li>
              <li>
                Agreement check: The website describes a five-year term in its
                FOCM information and a typically ten-year term for FOCO; confirm
                the term offered to you in writing.
              </li>
            </ul>

            <h2 className={h2}>Select the Right Store Format</h2>
            <ul className={ul}>
              <li>
                Mini Mart: A 600 to 1,000 square foot store suits a compact
                residential catchment, offering everyday grocery, personal care,
                homecare, beverages, snacks and stationery in an accessible
                neighbourhood space.
              </li>
              <li>
                Super Mart: A 1,000 to 3,000 square foot store adds dairy,
                fruits and vegetables, which can support more frequent visits
                but also requires careful freshness and wastage control.
              </li>
              <li>
                Hyper Mart: A 3,000 to 8,000 square foot store adds gifts, toys
                and frozen ready-to-eat products, and needs a larger customer
                base, stronger staffing and more planning.
              </li>
              <li>
                Practical selection: Choose your format according to carpet
                area, local demand, competition, budget and management
                capacity, not simply because a larger store appears more
                impressive.
              </li>
              <li>
                Investment at a glance: The total starting investment is
                approximately ₹18.5 lakh for a 600 square foot Mini Mart;
                request a written total for your selected site and format.
              </li>
            </ul>

            <h2 className={h2}>Find a Suitable Property in Sitapur</h2>
            <ul className={ul}>
              <li>
                Study neighbourhoods: Compare sites in localities such as Civil
                Lines, Arya Nagar, Vijay Lakshmi Nagar and Lalbagh, checking the
                households and shopping movement around each particular shop.
              </li>
              <li>
                Consider nearby towns: Biswan, Laharpur, Sidhauli, Mahmudabad
                and Misrikh can also be explored, provided local purchasing
                capacity, delivery access and company approval support your
                proposed outlet.
              </li>
              <li>
                Check visibility: Prefer a ground-floor property with an open
                frontage, clear signboard position, convenient entrance and
                enough space for shoppers to move comfortably with their
                purchases.
              </li>
              <li>
                Inspect utilities: Verify the electricity connection, lighting,
                drainage, ventilation, water seepage, storage space and security
                before signing a lease, because repairs can delay the opening.
              </li>
              <li>
                Seek company approval: You may propose your own location, but
                the team surveys population, purchasing capacity and local
                demand before approving it for the franchise.
              </li>
            </ul>

            <h2 className={h2}>Arrange Licences and Registrations</h2>
            <ul className={ul}>
              <li>
                Food business approval: A store selling food needs the
                appropriate FSSAI registration or licence, based on the nature
                and size of the business, before food sales begin.
              </li>
              <li>
                GST registration: Check your turnover, supply arrangement and
                franchise structure with a tax adviser to determine registration
                requirements and set up correct billing from the first day.
              </li>
              <li>
                Shop registration: Confirm registration requirements under Uttar
                Pradesh shop and establishment rules, along with any local
                municipal permission applicable to the exact address of your
                store.
              </li>
              <li>
                Weights and measures: If you sell loose goods, use weighing
                equipment that is verified under Legal Metrology requirements,
                and keep the certificate available at the outlet.
              </li>
              <li>
                Business identity: Udyam registration, a current bank account
                and organised records can help you manage the enterprise
                separately from household finances and prepare for future
                business needs.
              </li>
            </ul>

            <h2 className={h2}>Step-by-Step Store Setup Process</h2>
            <ul className={ul}>
              <li>
                Send your inquiry: Submit your name, contact details, state and
                city on the company website, then mention your proposed Sitapur
                location, shop size and preferred business model.
              </li>
              <li>
                Understand the offer: Attend the discussion, ask about
                responsibilities, total investment, agreement terms and support,
                and visit an existing store wherever possible before deciding.
              </li>
              <li>
                Submit documents: Provide identity proof, address proof, highest
                education certificate, cancelled cheque or passbook copy, and
                ownership or rental documents for the proposed property.
              </li>
              <li>
                Complete the site visit: The company evaluates the property; its
                application states that the site visitation fee is non-refundable
                once the visit takes place.
              </li>
              <li>
                Finalise the agreement: Review payment terms, operating duties,
                renewal and exit clauses with a qualified adviser before signing
                and making the agreed payment.
              </li>
              <li>
                Prepare the outlet: After approval, work moves to layout,
                interior design, branding, technology installation, opening
                stock planning and franchise kit handover.
              </li>
            </ul>

            <h2 className={h2}>Plan Your Layout and Opening Stock</h2>
            <ul className={ul}>
              <li>
                Clear customer flow: Place daily essentials in an easy-to-
                understand arrangement, keep aisles open and position the
                billing counter so checkout remains quick without blocking the
                entrance.
              </li>
              <li>
                Staples first: Keep dependable availability of atta, rice,
                pulses, edible oil, ghee, sugar and spices, using suitable pack
                sizes for daily purchases and monthly family baskets.
              </li>
              <li>
                Impulse categories: Display biscuits, snacks, beverages and
                personal care items neatly at eye level and near suitable
                points, encouraging useful additions without crowding the shop.
              </li>
              <li>
                Growing choices: Test tea, coffee, health drinks, millets,
                instant foods and ready-to-cook products according to customer
                response, then increase only the ranges that sell steadily.
              </li>
              <li>
                Freshness control: Check expiry dates, store goods away from
                damp or heat, and follow first-expiry-first-out rotation so
                older acceptable stock reaches customers before newer packs.
              </li>
            </ul>

            <h2 className={h2}>Train Staff and Launch Your Store</h2>
            <ul className={ul}>
              <li>
                Billing practice: Train the team to scan products, check prices,
                handle digital payments, correct billing errors and reconcile
                daily collections before the store opens to shoppers.
              </li>
              <li>
                Customer service: Staff should guide visitors politely, explain
                available choices honestly, listen to complaints and note
                frequently requested products that the store does not yet carry.
              </li>
              <li>
                Launch promotion: Use the company&apos;s local marketing
                support, attractive opening offers, neighbourhood outreach and
                digital messages to introduce the store without promising
                unavailable products or discounts.
              </li>
              <li>
                Final checklist: Test lighting, billing, weighing equipment,
                payment systems, price labels and stock records, then confirm
                that licences and safety arrangements are ready before launch
                day.
              </li>
            </ul>

            <h2 className={h2}>Manage the First 90 Days</h2>
            <ul className={ul}>
              <li>
                Days 1 to 30: Track footfall, bills, popular products and
                customer requests daily, while resolving shortages, pricing
                mistakes and checkout delays before they become regular
                problems.
              </li>
              <li>
                Days 31 to 60: Identify slow-moving items, adjust shelf
                placement, plan replenishment from sales records and build
                repeat visits through useful household offers and consistent
                service.
              </li>
              <li>
                Days 61 to 90: Review sales, expenses, wastage and feedback
                together, then set realistic improvement targets based on actual
                store performance instead of assumptions made before opening.
              </li>
              <li>
                Margin awareness: The website mentions an effective gross margin
                of 18% to 20%; gross margin is not net profit, and earnings
                depend on operating costs and sales.
              </li>
            </ul>

            <h2 className={h2}>Frequently Asked Questions</h2>
            <div className="mt-4 space-y-4">
              <div>
                <h3 className={h3}>
                  1. How do I start a Buyzaar Mart store in Sitapur?
                </h3>
                <p className="mt-2">
                  Submit an inquiry, discuss the model, apply, complete the site
                  survey, sign the agreement and set up the store.
                </p>
              </div>
              <div>
                <h3 className={h3}>2. What is the minimum space required?</h3>
                <p className="mt-2">
                  A Mini Mart needs at least 600 sq ft of carpet area.
                </p>
              </div>
              <div>
                <h3 className={h3}>3. What is the total starting investment?</h3>
                <p className="mt-2">
                  It starts from approximately ₹18.5 lakh. Confirm the final
                  amount for your site.
                </p>
              </div>
              <div>
                <h3 className={h3}>4. Can a beginner apply?</h3>
                <p className="mt-2">
                  Yes. Retail experience is not required, and training is
                  provided.
                </p>
              </div>
              <div>
                <h3 className={h3}>5. Can I use a rented shop?</h3>
                <p className="mt-2">
                  Yes. Keep a valid rental agreement and obtain company site
                  approval.
                </p>
              </div>
              <div>
                <h3 className={h3}>
                  6. What happens to expired or damaged goods?
                </h3>
                <p className="mt-2">
                  The company states that it takes them back. Confirm the
                  conditions in writing.
                </p>
              </div>
              <div>
                <h3 className={h3}>7. How can I contact the company?</h3>
                <p className="mt-2">
                  Call{" "}
                  <a href="tel:+919217991727" className={link}>
                    +91 9217991727
                  </a>{" "}
                  or email{" "}
                  <a href="mailto:info@thebuyzaarmart.com" className={link}>
                    info@thebuyzaarmart.com
                  </a>
                  .
                </p>
              </div>
            </div>

            
          </div>

                    <div className="mt-12 rounded-r-lg border-l-4 border-green-500 bg-green-50 p-8">
            <h2 className="mb-4 text-xl font-medium text-gray-900 sm:text-2xl">
              Start Your Grocery Franchise Investment in Sitapur
            </h2>


            <p className="mb-4 text-gray-800">
              Sitapur&apos;s daily grocery demand offers a practical opportunity for investors looking to build a branded neighbourhood grocery business.
            </p>


            <p className="mb-4 text-gray-800">
              Join The Buyzaar Mart franchise network with a structured investment model, operational support and a clear process from enquiry to launch.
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

          <CityInternalLinks
            city="sitapur"
            currentSlug="/sitapur/how-to-start-grocery-store-franchise-sitapur"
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