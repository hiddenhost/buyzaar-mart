import React from "react";
import CityInternalLinks from "@/app/components/CityInternalLinks";
import FranchiseEnquiryForm from "@/app/components/FranchiseEnquiryForm";

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "How to Open a Mart Franchise in Sitapur | Step-by-Step",
  description:
    "Learn how to open a mart franchise in Sitapur: choose a model and shop, get site approval, sign the agreement, set up the store and launch.",
  url: "https://www.thebuyzaarmart.com/sitapur/how-to-open-mart-franchise-in-sitapur",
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
      name: "How do I start opening a mart franchise in Sitapur?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Send an enquiry on thebuyzaarmart.com or call 9217991727.",
      },
    },
    {
      "@type": "Question",
      name: "What is the total investment?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It starts from ₹18.5 lakh for a Mini Mart.",
      },
    },
    {
      "@type": "Question",
      name: "What is the minimum shop size?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "600 square feet of carpet area.",
      },
    },
    {
      "@type": "Question",
      name: "Do I need retail experience?",
      acceptedAnswer: { "@type": "Answer", text: "No. Training is provided." },
    },
    {
      "@type": "Question",
      name: "Can I start before site approval?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Wait for written approval.",
      },
    },
    {
      "@type": "Question",
      name: "Who arranges the store design?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The company, per the approved format.",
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
              How to Open a Mart Franchise in Sitapur: From First Idea to
              Opening Day
            </h1>

            <h2 className={h2}>
               Opening a Mart Is a Project, Not Just a Purchase
            </h2>
            <ul className={ul}>
              <li>
                If you are wondering how to open a mart franchise in Sitapur,
                think of it as a project with stages: planning, site, approval,
                setup, launch and the first few months of running.
              </li>
              <li>
                The Buyzaar Mart is a supermarket and grocery franchise brand
                that supplies a store model, branding, POS billing, training and
                operational support to franchise partners.
              </li>
              <li>
                This guide follows the sequence of opening a store, with
                practical checks at every stage, so you know what to do and what
                to ask.
              </li>
              <li>
                It does not replace the company&apos;s own documents. Confirm
                every figure, clause and timeline with the team before you act.
              </li>
              <li>
                A mart works best when the owner treats it as a daily business
                that needs attention, not as a passive investment.
              </li>
            </ul>

            <h2 className={h2}>Stage 1: Understand What You Are Opening</h2>
            <h3 className={h3}>The Store Model</h3>
            <ul className={ul}>
              <li>
                A Buyzaar Mart is a neighbourhood grocery and supermarket store
                carrying groceries, FMCG items and daily essentials under one
                roof.
              </li>
              <li>
                Stores follow uniform branding and design, use POS billing and
                customer relationship tools, and adapt part of the product mix
                to local taste.
              </li>
              <li>
                The brand describes itself as &quot;Your Friendly Neighborhood
                Store&quot;, so service and trust matter as much as shelves and
                prices.
              </li>
            </ul>
            <h3 className={h3}>The Business Models</h3>
            <ul className={ul}>
              <li>
                FOCM: You own and fund the outlet and pay rent, salaries and
                electricity, while the company manages brand standards,
                technology, training and performance systems. The term described
                is 5 years.
              </li>
              <li>
                FOCO: You provide capital and space of at least 2,000 square
                feet, and the company operates the store. The term is typically
                10 years, with about 10% revenue sharing on monthly sales.
              </li>
              <li>
                Pick the model that fits your time, space and comfort with daily
                costs before you go further.
              </li>
            </ul>

            <h2 className={h2}>Stage 2: Choose the Store Size</h2>
            <ul className={ul}>
              <li>
                Mini Mart: 600 to 1,000 square feet, with grocery and staples,
                personal care, beverages, home care and hygiene, stationery,
                snacks and biscuits.
              </li>
              <li>
                Super Mart: 1,000 to 3,000 square feet, adding dairy items and
                fruits and vegetables.
              </li>
              <li>
                Hyper Mart: 3,000 to 8,000 square feet, adding gifts, toys and
                frozen ready-to-eat products.
              </li>
              <li>
                A minimum carpet area of 600 square feet is required, so measure
                inside the shop and not along the outer walls.
              </li>
              <li>
                For a first store, a size you can staff and stock confidently is
                usually wiser than the biggest space available.
              </li>
            </ul>

            <h2 className={h2}>Stage 3: Set Your Budget</h2>
            <ul className={ul}>
              <li>
                The website currently estimates total setup investment from
                ₹18.5 lakh for a Mini Mart, and larger formats need a higher
                total.
              </li>
              <li>
                The final amount depends on city, store size, condition of the
                premises and scope of work, so ask for a written quotation for
                your site.
              </li>
              <li>
                Keep separate working capital for rent, salaries, electricity,
                transport and household expenses during the early months.
              </li>
              <li>
                The website mentions an effective gross margin of 18% to 20% and
                a payback period of 18 to 24 months. These are estimates, not
                promises.
              </li>
              <li>
                If you plan to borrow, check what instalment your bank would
                expect and whether the store can pay it at modest sales.
              </li>
            </ul>

            <h2 className={h2}>Stage 4: Find the Right Shop in Sitapur</h2>
            <h3 className={h3}>Where to Look</h3>
            <ul className={ul}>
              <li>
                Residential colonies, main market roads, areas near schools, bus
                stops or weekly markets, and growing localities with little
                organised retail.
              </li>
              <li>
                Sitapur district had about 44.8 lakh people in the 2011 Census,
                and towns such as Biswan, Laharpur, Mahmudabad, Sidhauli,
                Misrikh and Khairabad each have their own catchment.
              </li>
            </ul>
            <h3 className={h3}>What to Check on Site</h3>
            <ul className={ul}>
              <li>
                Count passing shoppers at different hours over several days,
                including a weekend, and note which nearby stores are busy and
                why.
              </li>
              <li>
                Check frontage, signboard visibility, parking, unloading space,
                power supply, water and drainage, especially in the rainy
                season.
              </li>
              <li>
                Ask nearby families what they currently travel far to buy, since
                an unmet need can shape your product mix.
              </li>
            </ul>
            <h3 className={h3}>What to Settle With the Owner</h3>
            <ul className={ul}>
              <li>
                Confirm rent, deposit, lock-in period, yearly increase and who
                handles repairs and property tax.
              </li>
              <li>
                Get written permission for a grocery business, interior work and
                brand signage, and make sure the lease covers the agreement
                term.
              </li>
            </ul>

            <h2 className={h2}>
              Stage 5: Contact the Company and Share Your Plan
            </h2>
            <ul className={ul}>
              <li>
                Fill in the enquiry form on thebuyzaarmart.com, selecting Uttar
                Pradesh and entering Sitapur, or call{" "}
                <a href="tel:+919217991727" className={link}>
                  9217991727
                </a>{" "}
                or email{" "}
                <a href="mailto:info@thebuyzaarmart.com" className={link}>
                  info@thebuyzaarmart.com
                </a>
                .
              </li>
              <li>
                Mention your preferred model, shop size, locality and ownership
                status, and send photographs and a map pin if you can.
              </li>
              <li>
                Use the discussion to ask what the total investment covers,
                which amounts are refundable and what support is included.
              </li>
              <li>
                Ask whether any running store can be visited. The website lists
                outlets in Kanpur, Noida, Haridwar, Rohtak and Delhi.
              </li>
            </ul>

            <h2 className={h2}>Stage 6: Submit the Application and Documents</h2>
            <ul className={ul}>
              <li>
                Complete the franchise application form with personal, identity,
                address, banking and proposed store details.
              </li>
              <li>
                Keep ready your Aadhaar, PAN or Voter ID, highest education
                certificate, cancelled cheque or passbook copy, and ownership or
                rent papers.
              </li>
              <li>
                Upload the signed declaration as a PDF after reading it fully,
                and give only true information, because false details can lead
                to disqualification.
              </li>
            </ul>

            <h2 className={h2}>Stage 7: Site Survey and Approval</h2>
            <ul className={ul}>
              <li>
                The team surveys the proposed location and considers population,
                purchasing capacity and local demand before approving it.
              </li>
              <li>
                The declaration mentions a site visit fee that is non-refundable
                once the visit is made, so confirm the amount before the visit.
              </li>
              <li>
                If the site is not approved, ask for the reason and whether
                another premises in your area can be considered.
              </li>
              <li>
                Do not start interior work or sign a long lease until the
                approval is clear in writing.
              </li>
            </ul>

            <h2 className={h2}>Stage 8: Sign the Agreement</h2>
            <ul className={ul}>
              <li>
                Check fees, payment stages, supply terms, returns, territory,
                renewal, termination and exit conditions line by line.
              </li>
              <li>
                Ask for any verbal promise to be written into the agreement, and
                take advice from a lawyer or chartered accountant.
              </li>
              <li>
                Pay only through official company channels and keep every
                receipt and the signed copy in a safe place.
              </li>
            </ul>

            <h2 className={h2}>Stage 9: Store Setup</h2>
            <h3 className={h3}>What the Company Arranges</h3>
            <ul className={ul}>
              <li>
                Store layout, interior design and branding setup so that the
                outlet matches the brand look.
              </li>
              <li>
                Installation of the POS billing system and guidance on opening
                stock and product mix.
              </li>
              <li>
                Training for you and your staff on operations, billing and
                customer engagement.
              </li>
            </ul>
            <h3 className={h3}>What You Arrange</h3>
            <ul className={ul}>
              <li>
                The premises, rent, local staff, electricity connection and any
                licences that apply to your store.
              </li>
              <li>
                FSSAI, GST and local registrations should be checked with a
                chartered accountant, since requirements depend on your turnover
                and location.
              </li>
            </ul>

            <h2 className={h2}>Stage 10: Hire and Train Your Team</h2>
            <ul className={ul}>
              <li>
                Hire people who live nearby where possible, because they often
                know local families and can reach the shop reliably during
                festivals.
              </li>
              <li>
                Decide who handles billing, shelf filling, cleaning and
                receiving stock, and keep one trained backup for the counter.
              </li>
              <li>
                Use the company&apos;s training for staff, and repeat the main
                points in short weekly meetings so standards do not slip.
              </li>
              <li>
                Pay wages on time and plan weekly offs in advance, so the store
                does not run short of people on busy days.
              </li>
            </ul>

            <h2 className={h2}>Stage 11: Stock the Store and Plan Launch</h2>
            <ul className={ul}>
              <li>
                Begin with daily staples such as flour, rice, pulses, edible
                oil, sugar, tea, spices, soaps and detergents, following the
                company&apos;s opening stock recommendations.
              </li>
              <li>
                Ask which brands and pack sizes will be supplied to Sitapur,
                since the website lists associations such as HUL, ITC, Nestle,
                Britannia, Dabur and Patanjali.
              </li>
              <li>
                Work with the team on launch marketing, including local
                campaigns, leaflets and digital promotion near your store.
              </li>
              <li>
                Plan the opening day with clean floors, clear price labels,
                quick billing and a friendly welcome for early visitors.
              </li>
            </ul>

            <h2 className={h2}>Stage 12: The First 90 Days</h2>
            <ul className={ul}>
              <li>
                Month one: Focus on availability, cleanliness and billing
                accuracy, and note which products customers ask for most.
              </li>
              <li>
                Month two: Review slow stock, adjust order quantities and
                improve the placement of everyday items.
              </li>
              <li>
                Month three: Compare sales with rent, wages and power, plan
                local offers and decide which requests to add to the range.
              </li>
              <li>
                Check expiry dates daily. The company states that it takes back
                expired and damaged goods, so confirm the process and time
                limits in writing.
              </li>
            </ul>

            <h2 className={h2}>Questions to Ask Before You Commit</h2>
            <ul className={ul}>
              <li>
                What exactly does the total investment cover, what is charged
                separately, and which amounts are refundable or adjustable?
              </li>
              <li>
                How often will stock be delivered to Sitapur, what is the
                minimum order and who bears the transport cost?
              </li>
              <li>
                What are the renewal, termination and exit terms, and are there
                any ongoing charges after the store opens?
              </li>
              <li>
                Which launch marketing activities are included, and are any
                costs passed on to the franchisee?
              </li>
            </ul>

            <h2 className={h2}>Running the Store Day to Day</h2>
            <ul className={ul}>
              <li>
                Open with a quick check of cleanliness, lights, price labels,
                billing system and cash, then receive and verify deliveries.
              </li>
              <li>
                Keep aisles clear, shelves full and billing quick, especially in
                the evening rush when families shop after work.
              </li>
              <li>
                At closing, match cash and digital receipts with the POS report,
                list fast and slow items and plan the next order.
              </li>
              <li>
                Review sales, margin and expenses every month, and use audit
                feedback from the company to correct weak areas early.
              </li>
            </ul>

            <h2 className={h2}>Why Sitapur Can Support a Mart</h2>
            <ul className={ul}>
              <li>
                Agriculture, sugar mills and rice and flour mills shape local
                incomes, so spending may follow harvest and crushing seasons.
              </li>
              <li>
                Staples, oil, spices, tea, soaps and detergents are repeat
                purchases that keep a neighbourhood store busy through the year.
              </li>
              <li>
                Weddings, Holi, Eid, Navratri, Dussehra and Diwali can raise
                basket size, so plan festival stock early without overbuying
                slow items.
              </li>
              <li>
                The website does not currently list a running Buyzaar Mart store
                in Sitapur, so your own local study of demand and competition
                matters.
              </li>
            </ul>

            <h2 className={h2}>Mistakes to Avoid While Opening</h2>
            <ul className={ul}>
              <li>
                Taking a shop only because rent is low, even though few
                households pass it or access and parking are poor.
              </li>
              <li>
                Starting interior work before site approval, or signing a long
                lease that does not match the agreement term.
              </li>
              <li>
                Spending all your savings on setup and leaving nothing for
                salaries, bills and early stock.
              </li>
              <li>
                Trusting verbal assurances on supply, returns or support instead
                of asking for them in writing.
              </li>
              <li>
                Paying anyone who promises guaranteed approval or income, or
                sharing OTPs and banking passwords.
              </li>
            </ul>


            

            <h2 className={h2}>Frequently Asked Questions (FAQs)</h2>
            <div className="mt-4 space-y-4">
              <div>
                <h3 className={h3}>
                  1. How do I start opening a mart franchise in Sitapur?
                </h3>
                <p className="mt-2">
                  Send an enquiry on thebuyzaarmart.com or call{" "}
                  <a href="tel:+919217991727" className={link}>
                    9217991727
                  </a>
                  .
                </p>
              </div>
              <div>
                <h3 className={h3}>2. What is the total investment?</h3>
                <p className="mt-2">It starts from ₹18.5 lakh for a Mini Mart.</p>
              </div>
              <div>
                <h3 className={h3}>3. What is the minimum shop size?</h3>
                <p className="mt-2">600 square feet of carpet area.</p>
              </div>
              <div>
                <h3 className={h3}>4. Do I need retail experience?</h3>
                <p className="mt-2">No. Training is provided.</p>
              </div>
              <div>
                <h3 className={h3}>5. Can I start before site approval?</h3>
                <p className="mt-2">No. Wait for written approval.</p>
              </div>
              <div>
                <h3 className={h3}>6. Who arranges the store design?</h3>
                <p className="mt-2">The company, per the approved format.</p>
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
            currentSlug="/sitapur/how-to-open-mart-franchise-in-sitapur"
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