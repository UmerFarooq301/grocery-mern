import { useState } from "react";
import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, MessageCircle, ArrowRight } from "lucide-react";

const CONTACT_INFO = [
  {
    icon: Phone,
    title: "Call Us",
    value: "+923000000000",
    sub: "Mon–Sun, 9 AM – 9 PM",
    href: "tel:+923000000000",
    color: "bg-green-50 text-green-600",
  },
  {
    icon: Mail,
    title: "Email Us",
    value: "support@freshmart.pk",
    sub: "We reply within 2 hours",
    href: "mailto:support@freshmart.pk",
    color: "bg-blue-50 text-blue-600",
  },
  {
    icon: MapPin,
    title: "Our Office",
    value: "Gulberg III, Lahore",
    sub: "Punjab, Pakistan",
    href: "https://maps.google.com",
    color: "bg-orange-50 text-orange-600",
  },
  {
    icon: Clock,
    title: "Working Hours",
    value: "9 AM – 9 PM",
    sub: "7 Days a Week",
    href: null,
    color: "bg-purple-50 text-purple-600",
  },
];

const SUBJECTS = [
  "Order Issue",
  "Delivery Problem",
  "Refund Request",
  "Product Quality",
  "Account Help",
  "General Inquiry",
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Enter a valid email";
    if (!form.subject) e.subject = "Please select a subject";
    if (!form.message.trim()) e.message = "Message is required";
    else if (form.message.trim().length < 20) e.message = "Message must be at least 20 characters";
    return e;
  };

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    setErrors((er) => ({ ...er, [e.target.name]: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length > 0) { setErrors(e2); return; }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <div className="bg-white min-h-screen">

      {/* Hero */}
      <section className="bg-gradient-to-br from-orange-500 to-orange-600 text-white">
        <div className="container-pad py-16 text-center">
          <span className="inline-block bg-white/20 text-white text-xs font-bold px-4 py-1.5 rounded-full mb-4 uppercase tracking-widest">
            Get In Touch
          </span>
          <h1 className="text-4xl sm:text-5xl font-black mb-4">Help & Support</h1>
          <p className="text-orange-100 text-base max-w-lg mx-auto">
            Have a question, issue, or feedback? Our team is here to help you 7 days a week.
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="container-pad py-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-14">
          {CONTACT_INFO.map(({ icon: Icon, title, value, sub, href, color }) => {
            const Wrapper = href ? "a" : "div";
            return (
              <Wrapper
                key={title}
                href={href}
                target={href?.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className={`bg-white border border-gray-100 rounded-2xl p-5 hover:shadow-md transition-shadow ${href ? "cursor-pointer group" : ""}`}
              >
                <div className={`w-11 h-11 ${color} rounded-xl flex items-center justify-center mb-3`}>
                  <Icon size={20} />
                </div>
                <p className="text-xs font-semibold text-gray-400 mb-1">{title}</p>
                <p className={`text-sm font-bold text-gray-900 ${href ? "group-hover:text-orange-500 transition-colors" : ""}`}>{value}</p>
                <p className="text-xs text-gray-400 mt-0.5">{sub}</p>
              </Wrapper>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-5 gap-10">

          {/* Form */}
          <div className="lg:col-span-3">
            <h2 className="text-2xl font-black text-gray-900 mb-1">Send Us a Message</h2>
            <p className="text-sm text-gray-500 mb-7">Fill in the form and we'll get back to you within 2 hours.</p>

            {submitted ? (
              <div className="bg-green-50 border border-green-100 rounded-2xl p-10 text-center">
                <CheckCircle size={48} className="text-green-500 mx-auto mb-4" />
                <h3 className="text-xl font-black text-gray-900 mb-2">Message Sent!</h3>
                <p className="text-gray-500 text-sm mb-6">
                  Thanks <span className="font-semibold text-gray-800">{form.name}</span>! We've received your message and will reply to <span className="font-semibold">{form.email}</span> within 2 hours.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ name: "", email: "", phone: "", subject: "", message: "" }); }}
                  className="inline-flex items-center gap-2 bg-orange-500 text-white font-bold px-6 py-2.5 rounded-full hover:bg-orange-600 transition-colors text-sm"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-gray-600 mb-1.5 block">Full Name *</label>
                    <input
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 transition ${errors.name ? "border-red-400 bg-red-50" : "border-gray-200 bg-gray-50"}`}
                    />
                    {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-600 mb-1.5 block">Email Address *</label>
                    <input
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 transition ${errors.email ? "border-red-400 bg-red-50" : "border-gray-200 bg-gray-50"}`}
                    />
                    {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-gray-600 mb-1.5 block">Phone (Optional)</label>
                    <input
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+92 300 000 0000"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 transition"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-600 mb-1.5 block">Subject *</label>
                    <select
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 transition bg-gray-50 ${errors.subject ? "border-red-400 bg-red-50" : "border-gray-200"}`}
                    >
                      <option value="">Select a subject</option>
                      {SUBJECTS.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                    {errors.subject && <p className="text-xs text-red-500 mt-1">{errors.subject}</p>}
                  </div>
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-600 mb-1.5 block">Message *</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={5}
                    placeholder="Describe your issue or question in detail..."
                    className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 transition resize-none ${errors.message ? "border-red-400 bg-red-50" : "border-gray-200 bg-gray-50"}`}
                  />
                  <div className="flex items-center justify-between mt-0.5">
                    {errors.message ? <p className="text-xs text-red-500">{errors.message}</p> : <span />}
                    <p className="text-xs text-gray-400">{form.message.length} / 1000</p>
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold py-3.5 rounded-xl transition-colors disabled:opacity-60 disabled:cursor-not-allowed text-sm"
                >
                  {loading ? (
                    <><span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" /> Sending...</>
                  ) : (
                    <><Send size={16} /> Send Message</>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Right side info */}
          <div className="lg:col-span-2 space-y-5">
            <div className="bg-orange-50 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center">
                  <MessageCircle size={18} className="text-white" />
                </div>
                <h3 className="font-black text-gray-900">Quick Response</h3>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">
                For fastest support, mention your <span className="font-semibold text-gray-800">order number</span> in your message. Our team typically replies within 2 hours during business hours.
              </p>
            </div>

            <div className="bg-white border border-gray-100 rounded-2xl p-6">
              <h3 className="font-black text-gray-900 mb-4">Response Times</h3>
              <div className="space-y-3">
                {[
                  { type: "Order Issues", time: "Under 1 hour", dot: "bg-green-500" },
                  { type: "Delivery Problems", time: "Under 2 hours", dot: "bg-blue-500" },
                  { type: "Refund Requests", time: "2–4 hours", dot: "bg-orange-500" },
                  { type: "General Queries", time: "Same day", dot: "bg-purple-500" },
                ].map(({ type, time, dot }) => (
                  <div key={type} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${dot}`} />
                      <span className="text-sm text-gray-600">{type}</span>
                    </div>
                    <span className="text-xs font-semibold text-gray-800">{time}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 rounded-2xl p-6">
              <h3 className="font-black text-gray-900 mb-2">Check FAQ First</h3>
              <p className="text-sm text-gray-500 mb-4">Most questions are already answered in our FAQ section.</p>
              <Link
                to="/faq"
                className="inline-flex items-center gap-2 text-orange-500 font-semibold text-sm hover:underline"
              >
                Browse FAQs <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}