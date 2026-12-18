import React from "react";
import CityInternalLinks from "@/app/components/CityInternalLinks";
import FranchiseEnquiryForm from "@/app/components/FranchiseEnquiryForm";

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "How to Get a Grocery Franchise in Sitapur | Apply",
  description:
    "Learn how to get a grocery franchise in Sitapur with The Buyzaar Mart. Check eligibility, space, documents, total investment and approval steps.",
  url: "https://www.thebuyzaarmart.com/sitapur/how-to-get-grocery-franchise-in-sitapur",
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
      name: "How can I get a Buyzaar Mart grocery franchise in Sitapur?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Submit an inquiry, complete the application, obtain site approval and sign the agreement.",
      },
    },
    {
      "@type": "Question",
      name: "Is retail experience compulsory?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Training and support are offered to beginners.",
      },
    },
    {
      "@type": "Question",
      name: "What space do I need?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The minimum carpet area is 600 sq ft.",
      },
    },
    {
      "@type": "Question",
      name: "What is the total starting investment?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It starts from approximately ₹18.5 lakh. Confirm your site-specific total.",
      },
    },
    {
      "@type": "Question",
      name: "Does every application receive approval?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. The proposed site must pass the company's suitability assessment.",
      },
    },
    {
      "@type": "Question",
      name: "Can I apply with a rented property?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, with a suitable rental agreement and company site approval.",
      },
    },
    {
      "@type": "Question",
      name: "Is the site visit fee refundable?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The application states it is non-refundable once the visit has been made.",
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
              How to Get a Grocery Franchise in Sitapur: Eligibility,
              Application and Approval
            </h1>
            <ul className={ul}>
              <li>
                Getting a grocery franchise means meeting the company&apos;s
                requirements, offering a suitable property and agreeing to clear
                business terms.
              </li>
              <li>
                Preparing these before you apply can save time and help you ask
                better questions.
              </li>
              <li>
                If you want to get a grocery franchise in Sitapur, this guide
                explains how to apply to The Buyzaar Mart, what gets checked and
                what to verify before you make a commitment.
              </li>
            </ul>

            <h2 className={h2}>Who Can Apply for a Grocery Franchise?</h2>
            <ul className={ul}>
              <li>
                First-time entrepreneurs: People without retail experience can
                apply, because The Buyzaar Mart states that it provides
                training, user-friendly billing software and continuing
                operational assistance to new franchise partners.
              </li>
              <li>
                Existing shop owners: A kirana or general store owner can
                propose an existing property for review, provided it has enough
                usable space and the owner is willing to follow brand standards.
              </li>
              <li>
                Property owners: Someone with a suitable commercial space on a
                visible road or in a residential market can ask the company to
                assess it for a supermarket outlet.
              </li>
              <li>
                Investors seeking professional management: Those who do not wish
                to handle daily operations can discuss the company-operated
                model and check whether their property and plans meet its
                conditions.
              </li>
              <li>
                Family business planners: Families who want a long-term local
                enterprise can decide in advance who will sign the agreement,
                monitor the store and take important business decisions.
              </li>
            </ul>

            <h2 className={h2}>Why Choose The Buyzaar Mart?</h2>
            <ul className={ul}>
              <li>
                Focused grocery concept: The Buyzaar Mart is a
                Noida-headquartered supermarket franchise brand built around
                neighbourhood convenience, fair pricing, assured quality and
                support for retail ownership.
              </li>
              <li>
                Everyday product categories: Its store formats offer grocery and
                staples, personal care, homecare, beverages, snacks and
                stationery, with additional categories available in larger
                formats.
              </li>
              <li>
                Structured business support: The company provides site
                assessment, store design, technology, supply guidance, training
                and marketing, giving applicants a defined framework to discuss.
              </li>
              <li>
                Visible credentials: Its website displays FSSAI licensing, GST
                registration and MSME certification, which you can ask to verify
                during the franchise discussion.
              </li>
              <li>
                Outlets to visit: Listed running stores in Kanpur, Noida,
                Haridwar, Rohtak and Delhi can help you understand the store
                presentation and prepare practical questions.
              </li>
            </ul>

            <h2 className={h2}>Basic Requirements Before Applying</h2>
            <ul className={ul}>
              <li>
                Minimum space: You need at least 600 square feet of carpet area
                for a Mini Mart, so measure the usable selling and storage space
                before submitting your property details.
              </li>
              <li>
                Total investment: The franchise starts from approximately ₹18.5
                lakh for a 600 square foot Mini Mart; the final total depends on
                the site and project scope.
              </li>
              <li>
                Property access: You may use an owned or rented property, but
                you should have the right to operate the proposed business there
                for a suitable period.
              </li>
              <li>
                Willingness to follow systems: Franchise partners must
                understand the agreed branding, billing, operating and reporting
                requirements before they accept the business arrangement.
              </li>
              <li>
                Local commitment: A reliable contact person, attention to
                customer concerns and timely decisions can help the setup move
                forward and support the store after opening.
              </li>
            </ul>

            <h2 className={h2}>Select the Franchise Model You Want</h2>
            <ul className={ul}>
              <li>
                Company-managed ownership: Under Franchise Owned Company
                Managed, or FOCM, you own the outlet and bear operating
                expenses, while The Buyzaar Mart manages operations, technology,
                training and brand standards.
              </li>
              <li>
                Company-operated ownership: Under Franchise Owned Company
                Operated, or FOCO, you provide capital and retail space,
                including any rent, while the company handles daily operations
                and employees.
              </li>
              <li>
                Space condition: A FOCO store starts from 2,000 square feet, so
                applicants with smaller properties should discuss suitable
                alternatives rather than assume eligibility.
              </li>
              <li>
                Terms to compare: Check the duration, payments, expense duties
                and renewal conditions, including the website&apos;s references
                to five years under FOCM and typically ten under FOCO.
              </li>
            </ul>

            <h2 className={h2}>Match Your Property to a Store Format</h2>
            <ul className={ul}>
              <li>
                Mini Mart: A 600 to 1,000 square foot property can suit a
                focused neighbourhood grocery outlet with essential household,
                personal care, beverage, snack and stationery categories.
              </li>
              <li>
                Super Mart: A 1,000 to 3,000 square foot property allows a wider
                supermarket range that includes dairy products, fruits and
                vegetables for regular family shopping.
              </li>
              <li>
                Hyper Mart: A 3,000 to 8,000 square foot property supports a
                large range with gifts, toys and frozen ready-to-eat products,
                subject to suitable local demand.
              </li>
              <li>
                Honest measurement: Share accurate carpet area, frontage, floor
                level and storage details, because an incorrect estimate can
                affect the format, layout and business discussion.
              </li>
            </ul>

            <h2 className={h2}>Documents Needed for Your Application</h2>
            <ul className={ul}>
              <li>
                Identity proof: Prepare an Aadhaar card, PAN card or Voter ID,
                and check that the applicant&apos;s name and personal details
                are consistent across the application.
              </li>
              <li>
                Address proof: Keep a current supporting document for your
                address and ensure that copies are complete and readable before
                attaching them.
              </li>
              <li>
                Education certificate: The website asks for proof of the
                applicant&apos;s highest education, such as a 10th, 12th,
                graduate or postgraduate certificate.
              </li>
              <li>
                Banking proof: Provide a cancelled cheque or passbook copy as
                requested, and share sensitive financial documents only through
                a verified company channel.
              </li>
              <li>
                Property proof: Submit an ownership record or rental agreement
                for the proposed store, checking that the address matches the
                location described in your application.
              </li>
            </ul>

            <h2 className={h2}>Step-by-Step: How to Get the Franchise</h2>
            <ul className={ul}>
              <li>
                Step 1, submit an inquiry: Enter your name, email, phone number,
                state and city on the company website, then mention your Sitapur
                locality and available space.
              </li>
              <li>
                Step 2, attend the discussion: Ask about FOCM and FOCO, store
                formats, total investment, agreement terms and company support,
                and record the answers for comparison.
              </li>
              <li>
                Step 3, complete the form: Fill in personal, address, banking
                and property information carefully, read the declarations and
                upload the signed documents requested.
              </li>
              <li>
                Step 4, arrange the site visit: The company reviews your
                property; its application states that the site visitation fee is
                non-refundable after the visit is completed.
              </li>
              <li>
                Step 5, receive the site decision: Suitability depends on
                factors such as population, purchasing capacity and local
                demand, so submitting an application does not guarantee
                approval.
              </li>
              <li>
                Step 6, sign the agreement: After reviewing the terms with a
                qualified adviser, sign the agreement and make payment through
                the verified process specified for your franchise.
              </li>
              <li>
                Step 7, prepare for opening: Store work moves to interiors,
                branding, technology, franchise kit handover, staff training,
                product stocking and local launch planning.
              </li>
            </ul>

            <h2 className={h2}>Strengthen Your Sitapur Location Proposal</h2>
            <ul className={ul}>
              <li>
                Describe the catchment: Explain which residential areas,
                villages, institutions and markets are near the property, using
                your own observations without exaggerating household numbers.
              </li>
              <li>
                Name the exact locality: Whether your site is near Civil Lines,
                Arya Nagar, Vijay Lakshmi Nagar, Lalbagh or elsewhere, provide
                the complete address and a clear landmark.
              </li>
              <li>
                Share useful photographs: Show the frontage, inside space,
                entrance, road, parking and unloading area so the company can
                understand the property&apos;s current condition.
              </li>
              <li>
                Include nearby towns: Applicants from Biswan, Laharpur,
                Sidhauli, Mahmudabad or Misrikh should state the town clearly
                and ask about coverage and delivery feasibility.
              </li>
              <li>
                Mention competitors honestly: Note nearby grocery stores and
                explain possible gaps in range, convenience or presentation that
                your proposed outlet could address for shoppers.
              </li>
            </ul>

            <h2 className={h2}>Common Reasons an Application May Face Delays</h2>
            <ul className={ul}>
              <li>
                Incomplete paperwork: Missing signatures, unclear copies or
                inconsistent names can require resubmission, so review the full
                application and attachments before sending them.
              </li>
              <li>
                Uncertain property rights: A proposal may stall when the
                owner&apos;s permission, rental terms or commercial use of the
                premises has not been properly confirmed.
              </li>
              <li>
                Unsuitable space: Insufficient carpet area, difficult access,
                damp walls or unsafe conditions may require changes or lead the
                applicant to consider another property.
              </li>
              <li>
                Unresolved questions: Delaying decisions about the model,
                partners or budget can slow the process, especially when family
                members have different expectations about the business.
              </li>
            </ul>

            <h2 className={h2}>Verify Important Terms Before Payment</h2>
            <ul className={ul}>
              <li>
                Official contact: Confirm communication through the company
                website,{" "}
                <a href="tel:+919217991727" className={link}>
                  +91 9217991727
                </a>{" "}
                or{" "}
                <a href="mailto:info@thebuyzaarmart.com" className={link}>
                  info@thebuyzaarmart.com
                </a>{" "}
                before sharing documents or transferring money to any account.
              </li>
              <li>
                Written proposal: Ask for the total investment, store format,
                operating model, included services and payment conditions in
                writing for your proposed Sitapur property.
              </li>
              <li>
                Stock arrangements: Understand product supply, replenishment,
                ownership, damaged goods and expired stock procedures, including
                how claims are approved and settled.
              </li>
              <li>
                Exit conditions: Review cancellation, termination, renewal and
                transfer clauses so you know what happens if plans change before
                or after the store opens.
              </li>
              <li>
                Earnings expectations: The website mentions an effective gross
                margin of 18% to 20%; this does not guarantee net profit, sales
                or recovery within any period.
              </li>
            </ul>

            <h2 className={h2}>What Happens After Approval?</h2>
            <ul className={ul}>
              <li>
                Setup coordination: Keep the property ready for planned work,
                respond promptly to the company&apos;s questions and confirm who
                is responsible for repairs, utilities and permissions.
              </li>
              <li>
                Licences and checks: Arrange applicable food, tax, shop and
                weighing registrations, then verify that billing equipment,
                safety arrangements and records are ready.
              </li>
              <li>
                Training and launch: Participate in staff training, check
                opening inventory and plan neighbourhood promotion so customers
                can discover the store and receive reliable service.
              </li>
            </ul>

            <h2 className={h2}>Frequently Asked Questions</h2>
            <div className="mt-4 space-y-4">
              <div>
                <h3 className={h3}>
                  1. How can I get a Buyzaar Mart grocery franchise in Sitapur?
                </h3>
                <p className="mt-2">
                  Submit an inquiry, complete the application, obtain site
                  approval and sign the agreement.
                </p>
              </div>
              <div>
                <h3 className={h3}>2. Is retail experience compulsory?</h3>
                <p className="mt-2">
                  No. Training and support are offered to beginners.
                </p>
              </div>
              <div>
                <h3 className={h3}>3. What space do I need?</h3>
                <p className="mt-2">The minimum carpet area is 600 sq ft.</p>
              </div>
              <div>
                <h3 className={h3}>4. What is the total starting investment?</h3>
                <p className="mt-2">
                  It starts from approximately ₹18.5 lakh. Confirm your
                  site-specific total.
                </p>
              </div>
              <div>
                <h3 className={h3}>5. Does every application receive approval?</h3>
                <p className="mt-2">
                  No. The proposed site must pass the company&apos;s suitability
                  assessment.
                </p>
              </div>
              <div>
                <h3 className={h3}>6. Can I apply with a rented property?</h3>
                <p className="mt-2">
                  Yes, with a suitable rental agreement and company site
                  approval.
                </p>
              </div>
              <div>
                <h3 className={h3}>7. Is the site visit fee refundable?</h3>
                <p className="mt-2">
                  The application states it is non-refundable once the visit has
                  been made.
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
            currentSlug="/sitapur/how-to-get-grocery-franchise-in-sitapur"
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