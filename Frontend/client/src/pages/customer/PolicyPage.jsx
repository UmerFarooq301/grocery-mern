import { useState } from "react";
import { FileText, ShieldCheck, Truck, RotateCcw, Lock, ChevronDown } from "lucide-react";

const SECTIONS = [
  { id: "privacy", label: "Privacy Policy", icon: Lock },
  { id: "terms", label: "Terms & Conditions", icon: FileText },
  { id: "shipping", label: "Shipping Policy", icon: Truck },
  { id: "returns", label: "Return & Refund Policy", icon: RotateCcw },
  { id: "freshness", label: "Freshness Guarantee", icon: ShieldCheck },
];

const CONTENT = {
  privacy: {
    updated: "June 1, 2025",
    intro: "FreshMart ('we', 'us', 'our') is committed to protecting your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your data when you use our platform.",
    items: [
      {
        title: "Information We Collect",
        body: "We collect information you provide directly: name, email address, phone number, and delivery address when you register or place an order. We also collect usage data such as pages visited, products viewed, and device information to improve your experience.",
      },
      {
        title: "How We Use Your Information",
        body: "We use your information to process orders, arrange deliveries, send order confirmations and updates, provide customer support, personalise your shopping experience, and improve our platform. We do not sell your personal data to third parties.",
      },
      {
        title: "Data Sharing",
        body: "We share your delivery address and phone number with our trusted delivery partners solely for the purpose of completing your order. All partners are bound by confidentiality agreements. We may also share data with authorities when required by law.",
      },
      {
        title: "Cookies",
        body: "We use cookies and similar technologies to keep you logged in, remember your cart, and analyse site traffic. You can disable cookies in your browser settings, but this may affect some features of our platform.",
      },
      {
        title: "Data Retention",
        body: "We retain your account data for as long as your account is active. You may request deletion of your account and data at any time by contacting support@freshmart.pk. Order records may be retained for up to 5 years for legal compliance.",
      },
      {
        title: "Your Rights",
        body: "You have the right to access, correct, or delete your personal data. To exercise these rights or for any privacy-related questions, contact us at privacy@freshmart.pk.",
      },
    ],
  },
  terms: {
    updated: "June 1, 2025",
    intro: "These Terms and Conditions govern your use of the FreshMart platform. By using our services, you agree to be bound by these terms. Please read them carefully.",
    items: [
      {
        title: "Eligibility",
        body: "You must be at least 18 years of age or have the consent of a parent or guardian to use FreshMart. By using the platform, you confirm that all information you provide is accurate and current.",
      },
      {
        title: "Account Responsibility",
        body: "You are responsible for maintaining the confidentiality of your account credentials and for all activity that occurs under your account. Notify us immediately at support@freshmart.pk of any unauthorised use.",
      },
      {
        title: "Orders and Pricing",
        body: "All prices shown on FreshMart are in Pakistani Rupees (PKR) and are subject to change. Placing an order constitutes an offer to purchase at the listed price. We reserve the right to cancel orders due to pricing errors, stock unavailability, or suspected fraudulent activity.",
      },
      {
        title: "Acceptable Use",
        body: "You agree not to use the platform for any unlawful purpose, to misrepresent your identity, to submit false or misleading reviews, or to attempt to disrupt our systems. Violations may result in account suspension.",
      },
      {
        title: "Intellectual Property",
        body: "All content on FreshMart — including logos, product images, text, and code — is owned by or licensed to FreshMart. You may not reproduce, distribute, or create derivative works without our written permission.",
      },
      {
        title: "Limitation of Liability",
        body: "FreshMart is not liable for indirect, incidental, or consequential damages arising from use of the platform. Our liability is limited to the amount paid for the specific order giving rise to the claim.",
      },
      {
        title: "Changes to Terms",
        body: "We reserve the right to modify these terms at any time. Updated terms will be posted on this page. Continued use of the platform following changes constitutes acceptance of the new terms.",
      },
    ],
  },
  shipping: {
    updated: "June 1, 2025",
    intro: "We strive to deliver your groceries as quickly and reliably as possible. Here's everything you need to know about our shipping and delivery process.",
    items: [
      {
        title: "Delivery Areas",
        body: "We currently deliver across Lahore, Gujranwala, Faisalabad, and surrounding areas. Enter your address at checkout to confirm coverage. We are actively expanding to more cities.",
      },
      {
        title: "Delivery Timings",
        body: "We deliver 7 days a week from 9 AM to 9 PM. Orders placed before 2 PM qualify for same-day delivery. Orders placed after 2 PM will be scheduled for the following morning.",
      },
      {
        title: "Delivery Charges",
        body: "Delivery is FREE on all orders above Rs. 2,000. A flat delivery fee of Rs. 150 applies to orders below Rs. 2,000. The applicable delivery fee is shown clearly at checkout before you confirm.",
      },
      {
        title: "Order Tracking",
        body: "Once your order is confirmed, you can track its status in real time from My Account → My Orders. Statuses are: Pending → Confirmed → Processing → Shipped → Delivered.",
      },
      {
        title: "Failed Delivery",
        body: "If our rider is unable to reach you, they will call you before the delivery window closes. If no contact is made, your order will be rescheduled for the next available slot or cancelled with a full refund.",
      },
      {
        title: "Special Instructions",
        body: "You can add specific delivery instructions at checkout — for example, 'Leave with security guard' or 'Call before arriving'. Our riders follow these instructions as closely as possible.",
      },
    ],
  },
  returns: {
    updated: "June 1, 2025",
    intro: "We stand behind the quality of every product we deliver. If something isn't right, we will make it right. Here is our full return and refund policy.",
    items: [
      {
        title: "Freshness Guarantee",
        body: "If any fresh produce (vegetables, fruits, dairy) does not meet your expectations on freshness, contact us within 24 hours of delivery with a photo. We will issue a full refund or free replacement — your choice, no questions asked.",
      },
      {
        title: "Packaged & Non-Perishable Items",
        body: "Unopened packaged goods may be returned within 7 days of delivery if they are in their original condition. Items damaged in transit, or incorrect items sent by us, are eligible for immediate replacement or refund.",
      },
      {
        title: "How to Initiate a Return",
        body: "Go to My Account → My Orders, find the relevant order, and click 'Report an Issue'. Alternatively, contact support@freshmart.pk or call +92 300 123 4567. Include your order number and a description or photo of the issue.",
      },
      {
        title: "Refund Methods",
        body: "Refunds for COD orders are issued as account wallet credit within 24 hours, usable on your next order. Online payment refunds (when available) will be processed to the original payment method within 3–5 business days.",
      },
      {
        title: "Non-Returnable Items",
        body: "For hygiene reasons, the following items are non-returnable: opened food products (unless quality issue), personalised items, and items explicitly marked as non-returnable on the product page.",
      },
    ],
  },
  freshness: {
    updated: "June 1, 2025",
    intro: "The FreshMart Freshness Guarantee is our commitment to you. We source directly from farms and trusted suppliers to ensure every item that reaches your door meets our strict freshness standards.",
    items: [
      {
        title: "Our Promise",
        body: "Every fruit, vegetable, and dairy product we sell is sourced fresh — no cold storage delays, no middlemen. We work directly with farmers in Punjab who harvest to order, not in advance.",
      },
      {
        title: "Quality Checks",
        body: "Every order goes through a quality check at our fulfilment centre. Our team inspects produce for freshness, weight accuracy, and packaging integrity before dispatch.",
      },
      {
        title: "What Happens If You're Not Satisfied",
        body: "If any fresh item doesn't meet your standard — too ripe, bruised, or below the quality you expected — contact us within 24 hours with a photo. We will issue a full refund or a free replacement on your next order.",
      },
      {
        title: "Shelf Life Guidance",
        body: "Product pages include estimated shelf life for fresh items (e.g. 'Best within 3 days'). These are guidelines assuming standard refrigeration. For best results, store produce as recommended on the product listing.",
      },
      {
        title: "Seasonal Variation",
        body: "Fresh produce is subject to natural seasonal variation in size, colour, and taste. This is normal and does not constitute a quality issue. We always provide the best available produce for the season.",
      },
    ],
  },
};

function AccordionItem({ title, body }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-gray-100 rounded-2xl overflow-hidden">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-gray-50 transition-colors"
      >
        <span className="text-sm font-bold text-gray-800">{title}</span>
        <ChevronDown size={17} className={`text-orange-500 flex-shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="px-5 pb-5 pt-0">
          <p className="text-sm text-gray-500 leading-relaxed border-t border-gray-100 pt-4">{body}</p>
        </div>
      )}
    </div>
  );
}

export default function PolicyPage() {
  const [active, setActive] = useState("privacy");
  const section = CONTENT[active];

  return (
    <div className="bg-white min-h-screen">

      {/* Hero */}
      <section className="bg-gradient-to-br from-orange-500 to-orange-600 text-white">
        <div className="container-pad py-16 text-center">
          <h1 className="text-4xl sm:text-5xl font-black mb-4">Policies & Terms</h1>
          <p className="text-orange-100 text-base max-w-lg mx-auto">
            Everything you need to know about how FreshMart works — transparent and straightforward.
          </p>
        </div>
      </section>

      <section className="container-pad py-12">
        <div className="flex gap-8 flex-col lg:flex-row">

          {/* Sidebar */}
          <aside className="lg:w-60 flex-shrink-0">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3 px-1 hidden lg:block">Sections</p>
            <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
              {SECTIONS.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setActive(id)}
                  className={`flex items-center gap-2.5 px-4 py-3 rounded-xl text-sm font-semibold whitespace-nowrap transition-colors text-left flex-shrink-0 ${
                    active === id
                      ? "bg-orange-500 text-white"
                      : "bg-gray-50 text-gray-600 hover:bg-orange-50 hover:text-orange-600"
                  }`}
                >
                  <Icon size={15} /> {label}
                </button>
              ))}
            </div>
          </aside>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between mb-2 flex-wrap gap-2">
              <h2 className="text-2xl font-black text-gray-900">
                {SECTIONS.find((s) => s.id === active)?.label}
              </h2>
              <span className="text-xs text-gray-400 bg-gray-100 px-3 py-1 rounded-full">Last updated: {section.updated}</span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed mb-8 border-l-4 border-orange-400 pl-4 bg-orange-50/50 py-3 pr-4 rounded-r-xl">
              {section.intro}
            </p>
            <div className="space-y-3">
              {section.items.map((item) => (
                <AccordionItem key={item.title} title={item.title} body={item.body} />
              ))}
            </div>
            <p className="text-xs text-gray-400 mt-8 pt-6 border-t border-gray-100">
              Questions about our policies? Email us at{" "}
              <a href="mailto:grocery781@freshmart.pk" className="text-orange-500 hover:underline">grocery781@freshmart.pk</a>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}