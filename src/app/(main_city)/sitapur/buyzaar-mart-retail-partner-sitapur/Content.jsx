import React from "react";
import CityInternalLinks from "@/app/components/CityInternalLinks";
import FranchiseEnquiryForm from "@/app/components/FranchiseEnquiryForm";

const pageTitle =
  "Buyzaar Mart Retail Partner in Sitapur: Build a Neighbourhood Store Business";

const metaDescription =
  "Become a Buyzaar Mart retail partner in Sitapur. Learn partnership models, roles, store formats, daily operations, support and total investment.";

const sections = [
  {
    title: " What Partnership Means in Retail",
    items: [
      "Becoming a Buyzaar Mart retail partner in Sitapur means running or investing in a neighbourhood grocery store under an established brand name and system.",
      "A partnership of this kind divides the work, with the company bringing processes and support and the partner bringing capital, space, effort or local knowledge.",
      "The Buyzaar Mart describes itself as a friendly neighbourhood store offering groceries, FMCG items and daily essentials to urban and semi-urban households.",
      "This page explains who can partner, what each side is responsible for, how daily work looks and what to review before signing.",
      "A strong partnership rests on clear written terms, honest expectations and steady attention to customers, not only on a signboard.",
    ],
  },
  {
    title: "Why Become a Retail Partner Instead of Starting Alone?",
    subs: [
      {
        title: "A Ready System",
        items: [
          "A new independent shop must arrange suppliers, layout, billing and promotion by trial and error, which can take a long time.",
          "As a franchise partner, you get store planning, branding, POS technology and stock guidance that are already set up as a system.",
          "This gives a first-time owner a clearer starting point, although daily discipline is still essential for good results.",
        ],
      },
      {
        title: "A Shared Identity",
        items: [
          "Uniform branding and store design help the outlet look organised and recognisable from the first day of business.",
          "The brand pillars of simplicity, reliability, affordability with quality, and ownership with legacy guide how the business is presented.",
          "The company's mission is to help individuals build dignified livelihoods through neighbourhood stores that offer fairness and convenience.",
        ],
      },
    ],
  },
  {
    title: "Who Makes a Good Retail Partner?",
    subs: [
      {
        title: "Local Business Owners",
        items: [
          "Kirana and general store owners already understand customers and credit habits, and may want better layout, billing and stock control.",
          "A partner with local goodwill can use that trust while adding wider choice and a more organised shopping experience.",
        ],
      },
      {
        title: "First-Time Entrepreneurs",
        items: [
          "Young graduates, homemakers planning a family business and working people looking for change can all explore this route.",
          "The company states that retail experience is not required, and it provides training in operations, billing and customer engagement.",
        ],
      },
      {
        title: "Space Owners and Investors",
        items: [
          "Owners of a commercial property in a good location may prefer to run a store on it rather than leave it under-used.",
          "Investors who cannot give daily time can ask about the company-operated model, after checking the space and capital requirements.",
        ],
      },
    ],
  },
  {
    title: "Two Ways to Partner With Buyzaar Mart",
    subs: [
      {
        title: "FOCM Partnership",
        items: [
          "In the Franchise Owned, Company Managed model, you own the outlet and invest, while the company manages operations standards, technology and performance.",
          "You carry fixed and variable expenses such as rent, staff salaries and electricity, so your involvement in cost control matters greatly.",
          "The term described for this agreement is 5 years, with company support for renewal procedures and evaluation at the end.",
        ],
      },
      {
        title: "FOCO Partnership",
        items: [
          "In the Franchise Owned, Company Operated model, you provide capital and premises, and the company runs staffing, marketing and daily operations.",
          "A minimum store size of 2,000 square feet applies, and the agreement is typically structured for 10 years.",
          "The website mentions revenue sharing of about 10% on total monthly sales, so your earnings move with store performance.",
        ],
      },
    ],
  },
  {
    title: "Roles and Responsibilities in an FOCM Partnership",
    subs: [
      {
        title: "What the Company Brings",
        items: [
          "Location survey and approval, store layout, interior design, branding and help with agreement and onboarding formalities.",
          "Standard operating processes for daily work, POS billing, inventory control, hygiene, merchandising and customer service.",
          "Opening stock recommendations, replenishment guidelines, procurement systems, pricing inputs and logistics coordination.",
          "Initial training, local and digital marketing material, audits, performance dashboards and a dedicated support team.",
        ],
      },
      {
        title: "What You Bring as Partner",
        items: [
          "The setup capital and ownership of the outlet, along with rent, salaries, electricity and other ongoing expenses.",
          "Honest billing and reporting, regular stock checks and careful handling of cash and digital payments.",
          "A committed team that follows brand standards and treats every shopper politely, including on busy festival days.",
          "Local understanding of what families buy, when they shop and which products they expect to find.",
        ],
      },
    ],
  },
  {
    title: "The Sitapur Opportunity for a Retail Partner",
    subs: [
      {
        title: "Market Outlook",
        items: [
          "Sitapur district is part of the Lucknow division and recorded about 44.8 lakh people in the 2011 Census.",
          "Its headquarters, about 90 km from Lucknow, and towns such as Biswan, Laharpur and Mahmudabad serve many surrounding villages.",
          "Sidhauli, Misrikh, Maholi, Hargaon and Khairabad are other places where a partner can study neighbourhood demand.",
          "Farming, sugar mills and rice and flour mills form part of the local economy, which can give buying a seasonal rhythm.",
        ],
      },
      {
        title: "Choosing Your Catchment",
        items: [
          "Look for a site with many households within a short distance, steady foot traffic and easy parking for two-wheelers.",
          "Observe competing shops, local price sensitivity and peak shopping hours before deciding on a format.",
          "Ask residents what they currently travel far to buy, as this can reveal a useful gap in the neighbourhood.",
        ],
      },
    ],
  },
  {
    title: "Store Formats for Partners",
    items: [
      "Mini Mart: 600 to 1,000 square feet with staples, personal care, beverages, home care, stationery, snacks and biscuits.",
      "Super Mart: 1,000 to 3,000 square feet, adding dairy products, fruits and vegetables for more frequent visits.",
      "Hyper Mart: 3,000 to 8,000 square feet, further adding gifts, toys and frozen ready-to-eat products.",
      "A minimum carpet area of 600 square feet is required, and the team checks suitability before approval.",
    ],
  },
  {
    title: "Partnership Investment and Returns",
    items: [
      "The website currently estimates that total setup investment for a Buyzaar Mart franchise starts from ₹18.5 lakh for a Mini Mart.",
      "Larger formats need more, and the figure depends on city, size, site condition and scope, so obtain a written quotation.",
      "The company mentions an effective gross margin of 18% to 20%, which is earned before running expenses are deducted.",
      "An estimated payback period of 18 to 24 months is shown, but it is not guaranteed and depends on real store performance.",
      "Keep a separate reserve for monthly costs, so the business can run comfortably while the customer base is growing.",
    ],
  },
  {
    title: "A Day in the Life of a Retail Partner",
    subs: [
      {
        title: "Opening Hours",
        items: [
          "Check cleanliness, shelf filling, price labels, lights, billing system and cash before the first customer arrives.",
          "Receive deliveries, match them with the order, check expiry dates and place older stock in front for earlier sale.",
        ],
      },
      {
        title: "Business Hours",
        items: [
          "Guide shoppers, keep aisles clear, manage the billing queue and note requests for items that are missing.",
          "Watch staff behaviour and product display, and handle complaints calmly so customers feel confident to return.",
        ],
      },
      {
        title: "Closing Time",
        items: [
          "Match cash and digital receipts with the POS report, list fast and slow items and plan the next order.",
          "Review wastage, damaged packs and near-expiry goods so action can be taken early under the agreed return process.",
        ],
      },
    ],
  },
  {
    title: "How Partners Can Grow Customer Loyalty",
    items: [
      "Know regular families by name, understand their monthly buying pattern and inform them about relevant offers politely.",
      "Use customer relationship tools responsibly, asking permission before sending messages and protecting phone numbers from misuse.",
      "Offer festival combos, monthly ration packs and gift hampers that suit local budgets and tastes.",
      "Keep essential items always available, because a customer who finds an empty shelf may not return for the next purchase.",
      "Ensure clean floors, good lighting, clear signs and quick billing, as these small details shape the shopping experience.",
    ],
  },
  {
    title: "Building a Good Team With Your Partner Store",
    items: [
      "Hire people who live nearby where possible, as they often know local families and can reach the shop reliably on festival days.",
      "Explain duties clearly from the start, including billing, shelf filling, cleaning, receiving stock and speaking courteously with shoppers.",
      "Use the training offered for franchisees and staff, and repeat key points in short weekly meetings so standards do not slip.",
      "Pay wages on time, plan weekly offs in advance and keep one trained person as backup for the billing counter.",
    ],
  },
  {
    title: "Ongoing Support and Performance Reviews",
    items: [
      "Audits: Periodic operational and quality checks show whether the store is following standards and where correction is needed.",
      "Dashboards: Key measures help track sales, inventory and customer satisfaction, so decisions rest on data.",
      "Technical help: A support team assists with system and operating questions that arise during business.",
      "Returns: The company states that it takes back expired and damaged goods, subject to terms you should confirm in writing.",
    ],
  },
  {
    title: "Measure the Health of Your Partnership",
    items: [
      "Track average daily bills and the average amount per bill, to see whether more families are visiting or existing ones are buying more.",
      "Compare gross margin with rent, wages and power every month, because high sales alone do not show whether the store earns a profit.",
      "Note which shelves sell quickly and which stock sits for weeks, then adjust orders with help from the replenishment guidance.",
      "Ask a few regular shoppers for feedback on price, freshness, choice and service, and act on the points that come up repeatedly.",
      "Raise concerns with the support team early and keep written records, so both sides can review progress with the same facts.",
    ],
  },
  {
    title: "Plan Your First Three Months",
    items: [
      "Month one: Focus on availability, cleanliness and billing accuracy, and learn which products families in your lane ask for first.",
      "Month two: Review slow stock, adjust order quantities and improve the placement of daily essentials and impulse items.",
      "Month three: Compare sales with expenses, plan local offers and decide which customer requests are worth adding to the range.",
      "Keep notes from each month, because they become a practical reference when the same season or festival returns next year.",
    ],
  },
  {
    title: "Common Partnership Mistakes to Avoid",
    items: [
      "Expecting the brand name to bring customers without personal effort, courtesy and regular presence in the local community.",
      "Using daily sales cash for household spending before supplier payments, salaries and rent have been set aside.",
      "Ordering large quantities of slow products only because a festival is near, which can lock money on the shelves.",
      "Relying on verbal assurances about supply, support or returns instead of asking for them in the written agreement.",
    ],
  },
  {
    title: "Before You Sign as a Retail Partner",
    items: [
      "Read the clauses on fees, duties, supply, pricing, territory, renewal, termination, transfer and exit with full attention.",
      "Speak with existing partners and visit running stores, such as those listed in Kanpur, Noida, Haridwar, Rohtak and Delhi.",
      "Take advice from a lawyer or chartered accountant, and calculate results using cautious as well as expected sales.",
      "Confirm which licences apply to your store, such as FSSAI, GST and local registrations, and who will arrange them.",
      "Pay only through official company accounts and keep the signed agreement and receipts safely.",
    ],
  },
  {
    title: "Partner With Care and Commitment",
    items: [
      "A Buyzaar Mart retail partnership in Sitapur can suit people who want an organised store with system support and local ownership.",
      "Success will depend on your site, costs, service and attention, so enter the partnership with realistic expectations.",
      "To discuss it, visit thebuyzaarmart.com, call 9217991727 or email info@thebuyzaarmart.com.",
    ],
  },
];

const faqs = [
  {
    question: "Who can become a Buyzaar Mart retail partner?",
    answer: "Entrepreneurs, shop owners and investors can enquire.",
  },
  {
    question: "What is the total investment?",
    answer: "It starts from ₹18.5 lakh and varies by site.",
  },
  {
    question: "Is retail experience compulsory?",
    answer: "No. Training is provided.",
  },
  {
    question: "What if I cannot manage daily work?",
    answer: "Ask about the FOCO model.",
  },
  {
    question: "What space is needed?",
    answer: "At least 600 sq ft; FOCO needs 2,000 sq ft.",
  },
  {
    question: "Is income guaranteed?",
    answer: "No. It depends on store sales and expenses.",
  },
];

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Buyzaar Mart Retail Partner in Sitapur | The Buyzaar Mart",
  description: metaDescription,
  url: "https://www.thebuyzaarmart.com/sitapur/buyzaar-mart-retail-partner-sitapur",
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
    name: "The Buyzaar Mart Retail Partner Formats in Sitapur",
    itemListElement: [
      {
        "@type": "Offer",
        name: "Mini Mart",
        description:
          "600 to 1,000 square feet with staples, personal care, beverages, home care, stationery, snacks and biscuits, starting from ₹18.5 lakh total setup investment.",
      },
      {
        "@type": "Offer",
        name: "Super Mart",
        description:
          "1,000 to 3,000 square feet, adding dairy products, fruits and vegetables for more frequent visits.",
      },
      {
        "@type": "Offer",
        name: "Hyper Mart",
        description:
          "3,000 to 8,000 square feet, further adding gifts, toys and frozen ready-to-eat products.",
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
            currentSlug="/sitapur/buyzaar-mart-retail-partner-sitapur"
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