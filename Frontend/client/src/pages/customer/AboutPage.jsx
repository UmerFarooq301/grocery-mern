import { Link } from "react-router-dom";
import { Leaf, Truck, ShieldCheck, Users, Star, ArrowRight, Heart, Clock, Award } from "lucide-react";

const STATS = [
  { value: "50K+", label: "Happy Customers" },
  { value: "5,000+", label: "Products Available" },
  { value: "30 min", label: "Avg Delivery Time" },
  { value: "4.9★", label: "Customer Rating" },
];

const VALUES = [
  {
    icon: Leaf,
    title: "Farm Fresh Quality",
    desc: "We partner directly with local farms across Punjab to bring you the freshest produce — harvested and delivered the same day.",
    color: "bg-green-50 text-green-600",
  },
  {
    icon: Truck,
    title: "Same-Day Delivery",
    desc: "Order before 2 PM and receive your groceries at your doorstep the same day. We deliver 7 days a week, including public holidays.",
    color: "bg-blue-50 text-blue-600",
  },
  {
    icon: ShieldCheck,
    title: "100% Fresh Guarantee",
    desc: "Not happy with the freshness? We offer a full refund or free replacement — no questions asked. Your satisfaction is our promise.",
    color: "bg-orange-50 text-orange-600",
  },
  {
    icon: Heart,
    title: "Community First",
    desc: "We support local farmers and vendors, paying fair prices and building long-term relationships that strengthen our local economy.",
    color: "bg-pink-50 text-pink-600",
  },
  {
    icon: Clock,
    title: "Always Available",
    desc: "Our platform is open 24/7. Browse products, place orders, and track deliveries anytime — even at midnight.",
    color: "bg-purple-50 text-purple-600",
  },
  {
    icon: Award,
    title: "Best Prices",
    desc: "We cut out the middlemen. By sourcing directly from farms we pass the savings on to you — guaranteed lowest prices in your area.",
    color: "bg-yellow-50 text-yellow-600",
  },
];

const TEAM = [
  { name: "Ahmed Raza", role: "Founder & CEO", emoji: "👨‍💼" },
  { name: "Sara Khan", role: "Head of Operations", emoji: "👩‍💼" },
  { name: "Bilal Malik", role: "Head of Logistics", emoji: "👨‍🚀" },
  { name: "Zainab Ali", role: "Customer Experience", emoji: "👩‍🎓" },
];

export default function AboutPage() {
  return (
    <div className="bg-white min-h-screen">

      {/* Hero */}
      <section className="bg-gradient-to-br from-orange-500 via-orange-600 to-orange-700 text-white">
        <div className="container-pad py-20 text-center">
          <span className="inline-block bg-white/20 text-white text-xs font-bold px-4 py-1.5 rounded-full mb-5 uppercase tracking-widest">
            Our Story
          </span>
          <h1 className="text-4xl sm:text-5xl font-black mb-5 leading-tight">
            Bringing Freshness <br />
            <span className="text-orange-200">To Your Doorstep</span>
          </h1>
          <p className="text-orange-100 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-8">
            FreshMart started with one simple idea — everyone deserves access to fresh, affordable groceries without leaving home. We're on a mission to make that a reality for every family in Pakistan.
          </p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 bg-white text-orange-600 font-bold px-7 py-3 rounded-full hover:bg-orange-50 transition-colors shadow-lg"
          >
            Start Shopping <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-gray-100">
        <div className="container-pad py-12">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
            {STATS.map(({ value, label }) => (
              <div key={label} className="text-center">
                <p className="text-3xl sm:text-4xl font-black text-orange-500 mb-1">{value}</p>
                <p className="text-sm text-gray-500 font-medium">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="container-pad py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-xs font-bold text-orange-500 uppercase tracking-widest">Our Mission</span>
            <h2 className="text-3xl font-black text-gray-900 mt-2 mb-5 leading-tight">
              Making Fresh Groceries <br /> Accessible for Everyone
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Founded in 2023 in Lahore, FreshMart grew out of frustration with overcrowded markets, long queues, and the uncertainty of freshness. Our founders wanted a better way.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              Today we serve thousands of families across Punjab, delivering farm-fresh vegetables, fruits, dairy, bakery items, and daily essentials — all sourced directly from trusted local farmers and suppliers.
            </p>
            <p className="text-gray-600 leading-relaxed">
              We believe that eating fresh shouldn't be a luxury. With FreshMart, it's a simple click away.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {["🥕", "🥛", "🍞", "🥩", "🍎", "🥦"].map((emoji, i) => (
              <div
                key={i}
                className="bg-orange-50 rounded-2xl flex items-center justify-center h-24 text-4xl hover:bg-orange-100 transition-colors"
              >
                {emoji}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-gray-50 py-16">
        <div className="container-pad">
          <div className="text-center mb-12">
            <span className="text-xs font-bold text-orange-500 uppercase tracking-widest">Why Choose Us</span>
            <h2 className="text-3xl font-black text-gray-900 mt-2">Our Core Values</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {VALUES.map(({ icon: Icon, title, desc, color }) => (
              <div key={title} className="bg-white rounded-2xl p-6 hover:shadow-md transition-shadow">
                <div className={`w-12 h-12 ${color} rounded-xl flex items-center justify-center mb-4`}>
                  <Icon size={22} />
                </div>
                <h3 className="text-base font-bold text-gray-900 mb-2">{title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="container-pad py-16">
        <div className="text-center mb-12">
          <span className="text-xs font-bold text-orange-500 uppercase tracking-widest">The People</span>
          <h2 className="text-3xl font-black text-gray-900 mt-2">Meet Our Team</h2>
          <p className="text-gray-500 mt-3 text-sm max-w-lg mx-auto">A passionate group of people dedicated to getting the freshest groceries to your table.</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
          {TEAM.map(({ name, role, emoji }) => (
            <div key={name} className="text-center">
              <div className="w-20 h-20 bg-orange-50 rounded-full flex items-center justify-center text-4xl mx-auto mb-3">
                {emoji}
              </div>
              <p className="text-sm font-bold text-gray-900">{name}</p>
              <p className="text-xs text-gray-500 mt-0.5">{role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container-pad pb-16">
        <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-3xl p-10 text-center text-white">
          <h2 className="text-2xl sm:text-3xl font-black mb-3">Ready to experience freshness?</h2>
          <p className="text-orange-100 mb-6 max-w-md mx-auto text-sm">Join over 50,000 happy customers who get their groceries delivered fresh, fast, and affordably.</p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 bg-white text-orange-600 font-bold px-8 py-3 rounded-full hover:bg-orange-50 transition-colors"
          >
            Shop Now <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}