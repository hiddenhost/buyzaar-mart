import React from "react";
import CityInternalLinks from "@/app/components/CityInternalLinks";
import FranchiseEnquiryForm from "@/app/components/FranchiseEnquiryForm";

const pageTitle =
  "Buyzaar Mart FOCM Franchise in Sitapur: Own Your Store With Company Management Support";

const metaDescription =
  "Explore the Buyzaar Mart FOCM franchise in Sitapur: owner and company roles, store formats, 5-year term, total investment and how to apply.";

const sections = [
  {
    title: " Ownership Backed by a System",
    items: [
      "A Buyzaar Mart FOCM franchise in Sitapur lets you own a grocery and supermarket outlet while the company provides the management framework behind it.",
      "FOCM stands for Franchise Owned, Company Managed. You invest in the store and own it, while Buyzaar Mart manages operations standards, branding, technology, training and performance systems.",
      "This model suits entrepreneurs who want a business of their own but prefer a tested method over building every process from scratch.",
      "This page explains the model, responsibilities, store formats, total investment, agreement term, local market and the steps to apply from Sitapur.",
      "Use it to prepare your questions, then confirm every figure and clause directly with the company.",
    ],
  },
  {
    title: "What Does FOCM Mean in Practice?",
    subs: [
      {
        title: "The Core Idea",
        items: [
          "The franchisee provides the initial capital for store setup and owns the outlet, which means the business belongs to you and your family.",
          "The company, as franchisor, handles pre-launch support, brand standards, technology and ongoing guidance so the store follows one consistent system.",
          "Store categorisation follows the company's module of Mini Mart, Super Mart or Hyper Mart, depending on the size and potential of your location.",
        ],
      },
      {
        title: "Who Pays for What",
        items: [
          "Fixed expenses such as rent and staff salaries are borne by the franchisee, along with variable costs such as electricity and miscellaneous charges.",
          "The company arranges the layout, interior design and branding setup so that every store keeps a uniform look and identity.",
          "Because running costs are yours, careful monthly budgeting is as important as good stocking.",
        ],
      },
    ],
  },
  {
    title: "Why Entrepreneurs in Sitapur Choose FOCM",
    items: [
      "You keep ownership of the outlet and its goodwill, which can be built up and passed on within the family over the years.",
      "You stay close to the business, so decisions on staff, timings, local offers and customer relationships remain in your hands.",
      "You get brand identity, billing software, standard processes and training instead of learning every lesson through costly trial and error.",
      "Retail experience is not compulsory, as the company states that it trains franchisees and their staff in operations, POS billing and customer engagement.",
      "It can suit existing kirana owners who want to modernise, and first-time owners who are ready to give daily attention.",
    ],
  },
  {
    title: "What the Company Provides Under FOCM",
    subs: [
      {
        title: "Before Launch",
        items: [
          "Store location survey and approval, so that the shop is checked for population, purchasing capacity and local demand before it is accepted.",
          "Timely setup and launch of the new store according to brand elements and positioning, including interiors and store assets.",
          "Help with the franchise agreement, legal documentation and related onboarding formalities.",
        ],
      },
      {
        title: "After Launch",
        items: [
          "Standard operating processes covering daily operations, POS systems, inventory control and customer service.",
          "Opening stock recommendations, replenishment guidelines, procurement systems, pricing and product mix suggestions for local needs, and logistics coordination.",
          "Initial training for the franchisee and staff, followed by audits, performance reviews and technical help from a dedicated support team.",
          "Local marketing campaigns, digital strategies, brand materials and support in planning launch promotions.",
          "Performance dashboards and key indicators for sales, inventory and customer satisfaction, along with improvement plans after audits.",
        ],
      },
    ],
  },
  {
    title: "What You Do as the Franchise Owner",
    items: [
      "Provide the capital for setup and keep enough working capital for the early months, when sales are still building.",
      "Arrange the premises and pay rent, staff salaries, electricity and other running costs on time.",
      "Follow brand standards for hygiene, merchandising, uniforms, signage and customer service, and cooperate with audits.",
      "Record sales honestly, report as required and keep the billing system in regular use.",
      "Treat shoppers politely, and listen to their requests so that the product mix suits your neighbourhood.",
    ],
  },
  {
    title: "Store Formats Under the FOCM Model",
    subs: [
      {
        title: "Mini Mart",
        items: [
          "A Mini Mart uses 600 to 1,000 square feet and stocks personal care, beverages, grocery and staples, home care and hygiene, stationery, snacks and biscuits.",
          "It is a practical choice for colony lanes, small markets and first-time owners who want a focused store with manageable staff needs.",
        ],
      },
      {
        title: "Super Mart",
        items: [
          "A Super Mart uses 1,000 to 3,000 square feet and adds dairy items and fruits and vegetables to the Mini Mart range.",
          "It suits busy roads where customers prefer a larger basket, but fresh items need daily care to control wastage.",
        ],
      },
      {
        title: "Hyper Mart",
        items: [
          "A Hyper Mart uses 3,000 to 8,000 square feet and further adds gifts, toys and frozen ready-to-eat products.",
          "It needs strong footfall, parking and larger working capital, so test the demand before choosing it.",
        ],
      },
    ],
  },
  {
    title: "Total Investment, Margin and Payback",
    items: [
      "The current website estimate shows total setup investment for a Buyzaar Mart franchise starting from ₹18.5 lakh for a Mini Mart.",
      "Larger formats need a higher total, and city, store size, condition of the premises and scope of work can change the final amount.",
      "Ask for a written quotation for your own shop, and keep separate funds for rent, salaries, electricity and household needs.",
      "The website mentions an effective gross margin of 18% to 20%, from which operating expenses must still be paid.",
      "It also indicates a payback period of 18 to 24 months. Treat this as an estimate and prepare your own cautious calculation.",
    ],
  },
  {
    title: "Agreement Term and Renewal",
    items: [
      "The FOCM module describes an agreement term of 5 years, which is shorter than the 10-year structure mentioned for the company-operated model.",
      "The company supports franchisees with renewal procedures and evaluation of criteria at the end of the term.",
      "Ask in advance about renewal conditions, any fee at renewal, and what happens to the store, stock and signage if the agreement is not renewed.",
      "Read exit and termination clauses with a lawyer or chartered accountant before signing.",
    ],
  },
  {
    title: "FOCM Compared With FOCO",
    items: [
      "In FOCM, you bear rent, salaries and operating costs and stay involved in daily management, while in FOCO the company operates the store.",
      "FOCM can start from 600 square feet, whereas FOCO requires at least 2,000 square feet.",
      "FOCM gives you more control and more responsibility, while FOCO is meant for investors who prefer a hands-off role and revenue sharing.",
      "Choose according to the time you can give, the size of your property and your comfort with day-to-day costs.",
    ],
  },
  {
    title: "Budgeting Monthly Costs as an FOCM Owner",
    items: [
      "List fixed costs first: rent, staff salaries and any loan instalment, because these fall due every month whether sales are high or low.",
      "Add variable costs such as electricity, packing material, transport and small repairs, and keep a reserve for slow weeks.",
      "Compare your gross margin with these costs every month to see whether the store is truly earning a profit.",
      "Plan festival stock with care, so that extra purchases do not block cash needed for rent and wages.",
      "Keep personal and business money separate, and record every payment received and made through the POS system.",
    ],
  },
  {
    title: "Support Beyond the Opening Day",
    items: [
      "Audits: Regular operational and quality checks show where hygiene, display or stock practices need correction.",
      "Dashboards: Sales, inventory and customer satisfaction measures help you decide with facts instead of guesses.",
      "Brand consistency: Periodic reviews of signage, uniforms and presentation help every outlet keep the same customer experience.",
      "Technical help: A dedicated support team assists with system and operating queries during business hours.",
      "Improvement plans: After audits, the company recommends corrective actions so weak areas can be fixed early.",
    ],
  },
  {
    title: "The Sitapur Market Opportunity",
    subs: [
      {
        title: "District Overview",
        items: [
          "Sitapur district in the Lucknow division had about 44.8 lakh people in the 2011 Census, a large base of households.",
          "The headquarters lies about 90 km from Lucknow, and towns such as Biswan, Laharpur, Mahmudabad, Sidhauli, Misrikh and Khairabad serve nearby villages.",
        ],
      },
      {
        title: "Demand Through the Year",
        items: [
          "Agriculture, sugar mills and rice and flour mills shape local incomes, so spending may rise after harvest and crushing seasons.",
          "Staples, oil, spices, tea, soaps and detergents are repeat purchases that keep a neighbourhood store busy.",
          "Weddings, Holi, Eid, Navratri, Dussehra and Diwali create demand for bulk packs and gift hampers, so plan stock early.",
        ],
      },
    ],
  },
  {
    title: "Choosing a Shop for Your FOCM Store",
    items: [
      "Pick a place with many homes within walking or two-wheeler distance, such as a colony road, market lane or area near a school or bus stop.",
      "Count passing shoppers at different hours, study competing stores and ask residents what they travel far to buy.",
      "Check frontage, signboard visibility, unloading space, power supply and drainage, and confirm the carpet area is at least 600 square feet.",
      "Discuss rent, deposit, lock-in, yearly increase and signage permission with the owner, and make sure the lease covers the 5-year term.",
      "Wait for the company's site approval before starting any interior work or signing a long commitment.",
    ],
  },
  {
    title: "How to Apply for a FOCM Franchise in Sitapur",
    subs: [
      {
        title: "Enquiry and Discussion",
        items: [
          "Fill in the enquiry form on thebuyzaarmart.com, choosing Uttar Pradesh and entering Sitapur, or call 9217991727 or email info@thebuyzaarmart.com.",
          "Mention that you want the FOCM model and share your shop size, location and ownership status.",
        ],
      },
      {
        title: "Application and Survey",
        items: [
          "Complete the franchise application form and attach identity proof, address proof, education certificate, cancelled cheque or passbook and property papers.",
          "Upload the signed declaration as a PDF. The team then surveys the site, and the declaration mentions a non-refundable site visit fee after the visit.",
        ],
      },
      {
        title: "Agreement and Opening",
        items: [
          "Review and sign the agreement, make payment through official channels and keep every receipt.",
          "Interiors, branding, software, stock and franchise kit handover follow, along with staff training and launch marketing.",
        ],
      },
    ],
  },
  {
    title: "Running a Healthy FOCM Store",
    items: [
      "Keep daily essentials always available, and review slow-moving items every week so money is not locked on shelves.",
      "Check expiry dates daily. The company states that it takes back expired and damaged goods, so confirm the process and time limits in writing.",
      "Use POS reports to see which products sell, plan orders and compare margin with monthly expenses.",
      "Keep the store clean, well lit and easy to walk through, and make billing quick during evening rush hours.",
      "Hire reliable staff, train them well and keep a backup person for the billing counter.",
    ],
  },
  {
    title: "Questions to Ask Before You Sign",
    items: [
      "What exactly does the total investment cover, what is charged separately, and which amounts are refundable or adjustable?",
      "How often will stock be delivered to Sitapur, what is the minimum order and who bears transport costs?",
      "Which promotions and marketing activities are included, and are any costs passed on to the franchisee?",
      "Can you visit a running store or speak with an existing franchisee? The website lists outlets in Kanpur, Noida, Haridwar, Rohtak and Delhi.",
    ],
  },

];

const faqs = [
  {
    question: "What does FOCM mean?",
    answer: "Franchise Owned, Company Managed.",
  },
  {
    question: "What is the total investment?",
    answer: "It starts from ₹18.5 lakh and varies by site.",
  },
  {
    question: "What is the agreement term?",
    answer: "5 years, with renewal support.",
  },
  {
    question: "Who pays rent and salaries?",
    answer: "The franchisee.",
  },
  {
    question: "What is the minimum space?",
    answer: "600 square feet carpet area.",
  },
  {
    question: "Is experience required?",
    answer: "No. Training is provided.",
  },
];

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Buyzaar Mart FOCM Franchise in Sitapur | The Buyzaar Mart",
  description: metaDescription,
  url: "https://www.thebuyzaarmart.com/sitapur/buyzaar-mart-focm-franchise-sitapur",
  telephone: "+919217991727",
  email: "info@thebuyzaarmart.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "D-43, Third Floor, Sector-6",
    addressLocality: "Noida",
    postalCode: "201301",
    addressRegion: "Uttar Pradesh",
    addressCountry: "IN",
  },
  areaServed: {
    "@type": "City",
    name: "Sitapur",
  },
  openingHours: "Mo-Sa 09:00-19:00",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "The Buyzaar Mart FOCM Franchise Formats in Sitapur",
    itemListElement: [
      {
        "@type": "Offer",
        name: "Mini Mart",
        description:
          "600 to 1,000 square feet format under the FOCM model, starting from ₹18.5 lakh total setup investment.",
      },
      {
        "@type": "Offer",
        name: "Super Mart",
        description:
          "1,000 to 3,000 square feet format under the FOCM model, adding dairy items and fruits and vegetables.",
      },
      {
        "@type": "Offer",
        name: "Hyper Mart",
        description:
          "3,000 to 8,000 square feet format under the FOCM model, further adding gifts, toys and frozen ready-to-eat products.",
      },
    ],
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

const listClass = "list-disc space-y-2 pl-6";
const h2Class = "text-xl font-medium text-gray-900 sm:text-2xl";
const h3Class = "font-medium text-gray-900";

const BulletList = ({ items }) => (
  <ul className={listClass}>
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);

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
              {pageTitle}
            </h1>

            {sections.map((section) => (
              <React.Fragment key={section.title}>
                <h2 className={h2Class}>{section.title}</h2>
                {section.items ? <BulletList items={section.items} /> : null}
                {section.subs
                  ? section.subs.map((sub) => (
                    <React.Fragment key={sub.title}>
                      <h3 className={h3Class}>{sub.title}</h3>
                      <BulletList items={sub.items} />
                    </React.Fragment>
                  ))
                  : null}
              </React.Fragment>
            ))}



            <h2 className={h2Class}>Frequently Asked Questions (FAQs)</h2>

            <div className="mt-4 space-y-4">
              {faqs.map((faq, index) => (
                <div key={faq.question}>
                  <h3 className={h3Class}>
                    {index + 1}. {faq.question}
                  </h3>
                  <p className="mt-2">{faq.answer}</p>
                </div>
              ))}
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
            currentSlug="/sitapur/buyzaar-mart-focm-franchise-sitapur"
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