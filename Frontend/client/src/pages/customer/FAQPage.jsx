import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, Search, ShoppingBag, Truck, RotateCcw, CreditCard, User, ArrowRight } from "lucide-react";

const CATEGORIES = [
  { id: "orders", label: "Orders", icon: ShoppingBag },
  { id: "delivery", label: "Delivery", icon: Truck },
  { id: "returns", label: "Returns & Refunds", icon: RotateCcw },
  { id: "payment", label: "Payment", icon: CreditCard },
  { id: "account", label: "Account", icon: User },
];

const FAQS = [
  {
    category: "orders",
    q: "How do I place an order?",
    a: "Browse our shop, add items to your cart, proceed to checkout, enter your delivery address and payment method, then confirm your order. You'll receive a confirmation email instantly.",
  },
  {
    category: "orders",
    q: "Can I modify or cancel my order after placing it?",
    a: "You can cancel or modify your order within 30 minutes of placing it from your account under My Orders, as long as it hasn't been picked up by our delivery partner. After that, the order cannot be changed.",
  },
  {
    category: "orders",
    q: "How do I track my order?",
    a: "Go to My Account → My Orders and click on the order. You'll see the real-time status: Pending → Confirmed → Processing → Shipped → Delivered.",
  },
  {
    category: "orders",
    q: "What if an item I ordered is out of stock?",
    a: "If an item goes out of stock after you order, we'll notify you via email and issue a full refund for that item within 24 hours. The rest of your order will be delivered as normal.",
  },
  {
    category: "delivery",
    q: "What are the delivery timings?",
    a: "We deliver 7 days a week from 9 AM to 9 PM. Orders placed before 2 PM are eligible for same-day delivery. Orders placed after 2 PM will be delivered the next morning.",
  },
  {
    category: "delivery",
    q: "How much does delivery cost?",
    a: "Delivery is FREE on all orders above Rs. 2,000. For orders below Rs. 2,000, a flat delivery fee of Rs. 150 is applied at checkout.",
  },
  {
    category: "delivery",
    q: "Which areas do you deliver to?",
    a: "We currently deliver across Lahore, Gujranwala, Faisalabad, and surrounding areas. Enter your address at checkout to confirm if your area is covered. We're expanding rapidly!",
  },
  {
    category: "delivery",
    q: "What if I'm not home during delivery?",
    a: "Our delivery rider will call you before arriving. If you're unavailable, they'll wait up to 10 minutes. You can also add delivery instructions at checkout (e.g. leave with guard).",
  },
  {
    category: "returns",
    q: "What is your return policy?",
    a: "We offer a 100% freshness guarantee. If any item doesn't meet your freshness expectations, contact us within 24 hours of delivery with a photo and we'll issue a full refund or free replacement.",
  },
  {
    category: "returns",
    q: "How long do refunds take?",
    a: "Refunds are processed within 2–3 business days. For COD orders, refunds are issued as store credit to your account wallet, usable on your next order.",
  },
  {
    category: "returns",
    q: "Can I return non-perishable items?",
    a: "Yes — non-perishable items (packaged goods, household items) can be returned within 7 days if unopened and in original condition. Contact our support team to initiate a return.",
  },
  {
    category: "payment",
    q: "What payment methods do you accept?",
    a: "We currently accept Cash on Delivery (COD). Online payment via JazzCash, EasyPaisa, and bank card is coming very soon.",
  },
  {
    category: "payment",
    q: "Is Cash on Delivery available for all areas?",
    a: "Yes, COD is available across all our delivery zones. Please have the exact amount ready as our riders may not carry change.",
  },
  {
    category: "payment",
    q: "Are there any hidden charges?",
    a: "Never. The price you see is the price you pay. Delivery charges (if applicable) are shown clearly at checkout before you confirm your order.",
  },
  {
    category: "account",
    q: "How do I create an account?",
    a: "Click Sign Up in the top navbar, enter your name, email, and password, and you're done. You can also sign up during checkout.",
  },
  {
    category: "account",
    q: "I forgot my password. How do I reset it?",
    a: "On the login page, click 'Forgot Password', enter your registered email, and we'll send you a reset link. The link is valid for 30 minutes.",
  },
  {
    category: "account",
    q: "How do I update my delivery address?",
    a: "Go to My Account → Addresses. You can add up to 5 saved addresses and set one as your default for faster checkout.",
  },
];

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-gray-100 rounded-2xl overflow-hidden">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-gray-50 transition-colors"
      >
        <span className="text-sm font-semibold text-gray-800 pr-4">{q}</span>
        <ChevronDown
          size={18}
          className={`text-orange-500 flex-shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <div className="px-5 pb-4 pt-0">
          <p className="text-sm text-gray-500 leading-relaxed border-t border-gray-100 pt-3">{a}</p>
        </div>
      )}
    </div>
  );
}

export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState("orders");
  const [search, setSearch] = useState("");

  const filtered = FAQS.filter((f) => {
    const matchCat = f.category === activeCategory;
    const matchSearch = search
      ? f.q.toLowerCase().includes(search.toLowerCase()) || f.a.toLowerCase().includes(search.toLowerCase())
      : true;
    return search ? matchSearch : matchCat;
  });

  return (
    <div className="bg-white min-h-screen">

      {/* Hero */}
      <section className="bg-gradient-to-br from-orange-500 to-orange-600 text-white">
        <div className="container-pad py-16 text-center">
          <h1 className="text-4xl sm:text-5xl font-black mb-4">Frequently Asked Questions</h1>
          <p className="text-orange-100 text-base mb-8 max-w-lg mx-auto">
            Find quick answers to the most common questions about orders, delivery, returns, and more.
          </p>
          <div className="relative max-w-md mx-auto">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search your question..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-white text-gray-800 placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-white/60 shadow-lg"
            />
          </div>
        </div>
      </section>

      <section className="container-pad py-12">
        <div className="flex gap-8 flex-col lg:flex-row">

          {/* Sidebar categories */}
          {!search && (
            <aside className="lg:w-56 flex-shrink-0">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3 px-1">Categories</p>
              <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
                {CATEGORIES.map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    onClick={() => setActiveCategory(id)}
                    className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-colors flex-shrink-0 ${
                      activeCategory === id
                        ? "bg-orange-500 text-white"
                        : "bg-gray-50 text-gray-600 hover:bg-orange-50 hover:text-orange-600"
                    }`}
                  >
                    <Icon size={15} /> {label}
                  </button>
                ))}
              </div>
            </aside>
          )}

          {/* FAQ list */}
          <div className="flex-1">
            {search && (
              <p className="text-sm text-gray-500 mb-4">
                Showing results for "<span className="font-semibold text-gray-800">{search}</span>"
                <button onClick={() => setSearch("")} className="ml-2 text-orange-500 hover:underline">Clear</button>
              </p>
            )}
            {!search && (
              <h2 className="text-xl font-black text-gray-900 mb-5">
                {CATEGORIES.find((c) => c.id === activeCategory)?.label}
              </h2>
            )}
            {filtered.length === 0 ? (
              <div className="text-center py-16 text-gray-400">
                <p className="text-lg mb-2">No results found.</p>
                <p className="text-sm">Try different keywords or <Link to="/contact" className="text-orange-500 hover:underline">contact support</Link>.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {filtered.map((f) => <FAQItem key={f.q} q={f.q} a={f.a} />)}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Still need help */}
      <section className="container-pad pb-16">
        <div className="bg-orange-50 border border-orange-100 rounded-3xl p-8 text-center">
          <h2 className="text-xl font-black text-gray-900 mb-2">Still have a question?</h2>
          <p className="text-sm text-gray-500 mb-5">Our support team is available 7 days a week, 9 AM to 9 PM.</p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-orange-500 text-white font-bold px-7 py-3 rounded-full hover:bg-orange-600 transition-colors"
          >
            Contact Support <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}