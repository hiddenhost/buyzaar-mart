import React from "react";
import CityInternalLinks from "@/app/components/CityInternalLinks";
import FranchiseEnquiryForm from "@/app/components/FranchiseEnquiryForm";

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Mart Franchise Starting 18 Lakh in Sitapur | Mini Mart",
  description:
    "Searching for a mart franchise starting 18 lakh in Sitapur? Plan a Buyzaar Mart Mini Mart from about ₹18.5 lakh. See space, products and setup.",
  url: "https://www.thebuyzaarmart.com/sitapur/mart-franchise-starting-18-lakh-sitapur",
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
      name: "Does the mart franchise start at ₹18 lakh?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The current calculator starts at approximately ₹18.5 lakh.",
      },
    },
    {
      "@type": "Question",
      name: "What size is a Mini Mart?",
      acceptedAnswer: { "@type": "Answer", text: "It covers 600 to 1,000 sq ft." },
    },
    {
      "@type": "Question",
      name: "Can a beginner manage this business?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Beginners can apply, and the company states that training is provided.",
      },
    },
    {
      "@type": "Question",
      name: "Is rent part of monthly expenses?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. The franchisee is responsible for store rent.",
      },
    },
    {
      "@type": "Question",
      name: "Can I use an existing shop?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, subject to carpet area, suitability and site approval.",
      },
    },
    {
      "@type": "Question",
      name: "Is profit guaranteed?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Results depend on sales, costs and business execution.",
      },
    },
    {
      "@type": "Question",
      name: "How do I contact The Buyzaar Mart?",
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
              Mart Franchise Starting 18 Lakh in Sitapur: Planning Your First
              Mini Mart
            </h1>
            <ul className={ul}>
              <li>
                A compact mart is often the first format people consider when
                they want to move into organised retail.
              </li>
              <li>
                Searches for a mart franchise starting at ₹18 lakh are common,
                but The Buyzaar Mart&apos;s current calculator starts at
                approximately ₹18.5 lakh.
              </li>
              <li>
                This guide shows what that entry level means and how to plan a
                practical Mini Mart in Sitapur, from the shop interior to the
                daily routine.
              </li>
            </ul>

            <h2 className={h2}>The Current Starting Investment</h2>
            <ul className={ul}>
              <li>
                Updated figure: A Buyzaar Mart franchise now starts from
                approximately ₹18.5 lakh for a 600 square foot Mini Mart, so
                prepare your plan around this amount rather than ₹18 lakh.
              </li>
              <li>
                Format range: The company shows a Mini Mart total of
                approximately ₹18.5 lakh to ₹26 lakh, covering compact stores
                between 600 and 1,000 square feet.
              </li>
              <li>
                Final confirmation: City, shop condition and project scope can
                affect the total, which is why you should obtain a written
                proposal for your own Sitapur property.
              </li>
              <li>
                Budget comfort: Arrange any difference from your original ₹18
                lakh plan in advance and keep a separate reserve for rent,
                expenses and slower early sales.
              </li>
            </ul>

            <h2 className={h2}>Why a Mini Mart Can Be a Practical Beginning</h2>
            <ul className={ul}>
              <li>
                Focused selection: A compact outlet concentrates on products
                households use regularly, helping a new owner learn demand
                without immediately managing a very large assortment.
              </li>
              <li>
                Neighbourhood fit: A 600 to 1,000 square foot shop can be
                considered for residential streets and smaller markets where
                nearby families value quick, convenient shopping.
              </li>
              <li>
                Manageable learning: A smaller floor makes it easier to see
                empty shelves, untidy displays and billing queues, although
                careful daily supervision remains necessary.
              </li>
              <li>
                Room to learn: First-time entrepreneurs can understand customer
                preferences and store routines before thinking about a wider
                format or another business commitment.
              </li>
              <li>
                Not automatically low risk: Compact size does not guarantee
                profit, since rent, competition, location and service quality
                can strongly affect the final business result.
              </li>
            </ul>

            <h2 className={h2}>Understanding The Buyzaar Mart</h2>
            <ul className={ul}>
              <li>
                Brand identity: The Buyzaar Mart is a Noida-headquartered
                supermarket franchise with the tagline &quot;अपना बाजार – बचत का
                साथ, Quality की बात&quot; and a friendly neighbourhood focus.
              </li>
              <li>
                Retail support: The company offers site guidance, interior
                planning, branding, opening stock recommendations, training and
                local promotion within its franchise arrangement.
              </li>
              <li>
                Billing technology: Its POS system helps staff create bills and
                record sales, giving the franchise a more organised base for
                reviewing daily activity.
              </li>
              <li>
                Recognised associations: The website shows brands such as HUL,
                Nestle, ITC, Britannia, Parle, Dabur and Tata Consumer among its
                associations.
              </li>
              <li>
                Compliance information: FSSAI, GST and MSME credentials are
                displayed by the company, while each outlet should arrange the
                registrations required for its own operations.
              </li>
            </ul>

            <h2 className={h2}>Plan Your 600 to 1,000 Sq Ft Store</h2>
            <ul className={ul}>
              <li>
                Measure usable space: Confirm at least 600 square feet of carpet
                area after considering walls, pillars and other parts that
                cannot hold shelves or serve customers.
              </li>
              <li>
                Plan the entrance: Keep the doorway open and welcoming, with a
                visible signboard and enough room for shoppers carrying bags to
                enter and leave comfortably.
              </li>
              <li>
                Organise aisles: Arrange shelving so customers can find staples,
                household goods and snacks without bumping into each other or
                crowding the billing counter.
              </li>
              <li>
                Position checkout: Place the counter where staff can bill
                efficiently and observe the store, while keeping the queue away
                from the main entrance where possible.
              </li>
              <li>
                Allow storage: Keep a clean, dry space for reserve products,
                with cartons raised off the floor and checked regularly for
                dampness or pest damage.
              </li>
            </ul>

            <h2 className={h2}>Products to Include in Your Mini Mart</h2>
            <ul className={ul}>
              <li>
                Grocery and staples: Offer atta, rice, pulses, oil, sugar and
                spices in sizes suited to weekly and monthly household needs
                within your customer catchment.
              </li>
              <li>
                Personal and home care: Include soaps, toothpaste, shampoos,
                detergents and cleaning products so shoppers can complete more
                routine purchases during the same visit.
              </li>
              <li>
                Snacks and beverages: Stock biscuits, namkeen, tea, coffee and
                drinks according to demand, avoiding excessive quantities of
                products with uncertain movement.
              </li>
              <li>
                Stationery essentials: Carry useful school and office items
                where local demand exists, placing them neatly without taking
                space away from faster-selling necessities.
              </li>
              <li>
                New categories: Introduce millets or ready-to-cook foods
                carefully, observe repeat purchases and check expiry dates
                before increasing quantities.
              </li>
            </ul>

            <h2 className={h2}>Choose the Right Sitapur Location</h2>
            <ul className={ul}>
              <li>
                Find your customers: Look for occupied residential areas and
                daily shopping routes, then speak with nearby households about
                what they cannot easily buy.
              </li>
              <li>
                Compare properties: Civil Lines, Arya Nagar, Vijay Lakshmi Nagar
                and Lalbagh can be explored, but the rent and potential of each
                particular shop may differ.
              </li>
              <li>
                Look beyond the city: For Biswan, Laharpur, Sidhauli, Mahmudabad
                or Misrikh, confirm local demand, delivery feasibility and
                company approval before finalising property.
              </li>
              <li>
                Avoid costly space: A prominent shop is useful only if expected
                business can reasonably support its rent, repairs and other
                continuing expenses.
              </li>
              <li>
                Wait for the survey: The company evaluates population,
                purchasing capacity and demand, so obtain site approval before
                making significant changes to the premises.
              </li>
            </ul>

            <h2 className={h2}>Understand the FOCM Arrangement</h2>
            <ul className={ul}>
              <li>
                Your outlet: Under Franchise Owned Company Managed, you invest
                in the setup and own the outlet while working within The Buyzaar
                Mart&apos;s brand and operating standards.
              </li>
              <li>
                Company role: The company manages operations, technology,
                training and performance systems, with support for marketing and
                inventory processes.
              </li>
              <li>
                Your costs: Rent, staff salaries, electricity and miscellaneous
                expenses remain the franchisee&apos;s responsibility, so include
                them in your monthly financial planning.
              </li>
              <li>
                Contract clarity: Read renewal, supply, payment and exit terms
                carefully; the company&apos;s FOCM information refers to renewal
                at the end of five years.
              </li>
              <li>
                Other model: Franchise Owned Company Operated requires at least
                2,000 square feet and therefore does not suit a compact Mini
                Mart property.
              </li>
            </ul>

            <h2 className={h2}>Apply and Set Up Your Mart</h2>
            <ul className={ul}>
              <li>
                Send your details: Submit an inquiry with your name, phone
                number, email, state and city, adding your shop&apos;s carpet
                area and locality.
              </li>
              <li>
                Discuss the proposal: Ask what the current total covers, which
                monthly duties remain yours and what support is available for
                your selected location.
              </li>
              <li>
                Prepare records: Arrange Aadhaar, PAN or Voter ID, address and
                education proof, bank proof and ownership or rental documents
                for the property.
              </li>
              <li>
                Complete review: The company surveys the proposed site, and its
                application says the visitation fee is non-refundable after the
                visit has happened.
              </li>
              <li>
                Finalise terms: Check the agreement with a qualified adviser,
                make verified payments and move ahead with interiors,
                registrations, training and stocking.
              </li>
            </ul>

            <h2 className={h2}>A Simple Daily Routine for the Store</h2>
            <ul className={ul}>
              <li>
                Before opening: Check cleanliness, lighting, shelf gaps, price
                labels and billing equipment so the first customers can shop
                without avoidable difficulties.
              </li>
              <li>
                During business hours: Assist shoppers, replenish accessible
                stock, keep aisles clear and record requests for products that
                are not currently available.
              </li>
              <li>
                Stock receipt: Match deliveries with records, check quantity,
                packaging and expiry dates, and report shortages or damage
                through the agreed process promptly.
              </li>
              <li>
                Before closing: Reconcile cash and digital payments, review
                billing exceptions, protect perishable goods and prepare the
                next day&apos;s priorities with staff.
              </li>
            </ul>

            <h2 className={h2}>Build Customer Trust Gradually</h2>
            <ul className={ul}>
              <li>
                Keep essentials available: Regular shoppers are more likely to
                return when they can rely on finding their common household
                items during repeated visits.
              </li>
              <li>
                Show clear prices: Accurate labels and itemised bills reduce
                confusion and make it easier for customers to compare choices
                with confidence.
              </li>
              <li>
                Handle complaints: Listen politely, check the bill or product
                and explain the solution without arguing with a customer in
                front of other shoppers.
              </li>
              <li>
                Promote honestly: Introduce genuine offers and seasonal products
                to nearby families through suitable local and digital
                communication supported by the company.
              </li>
            </ul>

            <h2 className={h2}>Review Earnings Carefully</h2>
            <ul className={ul}>
              <li>
                Margin information: The website states an effective gross margin
                of 18% to 20%, but operating expenses must be deducted before
                judging net profit.
              </li>
              <li>
                Recovery expectation: The calculator indicates an 18 to 24 month
                payback estimate, which is not a guaranteed recovery period for
                your store.
              </li>
              <li>
                Weekly review: Compare sales, wastage, expenses and missing
                stock, then make practical improvements based on what customers
                are actually buying.
              </li>
            </ul>

            <h2 className={h2}>Frequently Asked Questions</h2>
            <div className="mt-4 space-y-4">
              <div>
                <h3 className={h3}>
                  1. Does the mart franchise start at ₹18 lakh?
                </h3>
                <p className="mt-2">
                  The current calculator starts at approximately ₹18.5 lakh.
                </p>
              </div>
              <div>
                <h3 className={h3}>2. What size is a Mini Mart?</h3>
                <p className="mt-2">It covers 600 to 1,000 sq ft.</p>
              </div>
              <div>
                <h3 className={h3}>3. Can a beginner manage this business?</h3>
                <p className="mt-2">
                  Beginners can apply, and the company states that training is
                  provided.
                </p>
              </div>
              <div>
                <h3 className={h3}>4. Is rent part of monthly expenses?</h3>
                <p className="mt-2">
                  Yes. The franchisee is responsible for store rent.
                </p>
              </div>
              <div>
                <h3 className={h3}>5. Can I use an existing shop?</h3>
                <p className="mt-2">
                  Yes, subject to carpet area, suitability and site approval.
                </p>
              </div>
              <div>
                <h3 className={h3}>6. Is profit guaranteed?</h3>
                <p className="mt-2">
                  No. Results depend on sales, costs and business execution.
                </p>
              </div>
              <div>
                <h3 className={h3}>7. How do I contact The Buyzaar Mart?</h3>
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
          </div>

          <CityInternalLinks
            city="sitapur"
            currentSlug="/sitapur/mart-franchise-starting-18-lakh-sitapur"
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