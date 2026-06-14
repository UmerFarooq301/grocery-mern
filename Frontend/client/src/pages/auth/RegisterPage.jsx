import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAppDispatch, useAuth } from "../../hooks/index.js";
import { registerUser, clearError } from "../../features/auth/authSlice.js";
import {
  ShoppingCart, User, Mail, Lock, Eye, EyeOff,
  Zap, ShieldCheck, Tag, UserPlus,
} from "lucide-react";

/* ── password strength helper ─────────────────────────────────── */
function getStrength(pw) {
  if (!pw) return 0;
  const strong =
    pw.length >= 8 &&
    /[A-Z]/.test(pw) &&
    /[0-9]/.test(pw) &&
    /[^A-Za-z0-9]/.test(pw);
  if (strong) return 4;
  if (pw.length >= 6 && (/[A-Z]/.test(pw) || /[0-9]/.test(pw))) return 2;
  return 1;
}

const PERKS = [
  {
    Icon: Zap,
    title: "Same-day delivery",
    sub: "Order before 2 PM for delivery today",
  },
  {
    Icon: ShieldCheck,
    title: "100% fresh guarantee",
    sub: "Not fresh? We'll replace or refund it",
  },
  {
    Icon: Tag,
    title: "Exclusive member deals",
    sub: "Save up to 30% on weekly picks",
  },
];

const SHELF_ITEMS = [
  { emoji: "🥦", name: "Broccoli", price: "$1.20" },
  { emoji: "🍎", name: "Apples",   price: "$2.50" },
  { emoji: "🥛", name: "Milk",     price: "$1.80" },
  { emoji: "🍊", name: "Oranges",  price: "$3.00" },
  { emoji: "🥕", name: "Carrots",  price: "$0.90" },
];

/* ── strength bar colors ───────────────────────────────────────── */
const barColor = (strength, idx) => {
  if (strength === 0) return "bg-gray-200";
  if (strength === 1) return idx < 1 ? "bg-red-400"    : "bg-gray-200";
  if (strength === 2) return idx < 3 ? "bg-orange-400" : "bg-gray-200";
  return "bg-green-400"; // 4 → all bars green
};

export default function RegisterPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, loading, error } = useAuth();

  const [form, setForm]       = useState({ name: "", email: "", password: "" });
  const [showPw, setShowPw]   = useState(false);
  const [agreed, setAgreed]   = useState(false);

  const strength = getStrength(form.password);

  useEffect(() => {
    if (isAuthenticated) navigate("/", { replace: true });
    return () => dispatch(clearError());
  }, [isAuthenticated, navigate, dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!agreed) return;
    dispatch(registerUser(form));
  };

  const set = (key) => (e) => setForm((p) => ({ ...p, [key]: e.target.value }));

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-4xl rounded-2xl overflow-hidden shadow-xl flex">

        {/* ── LEFT PANEL ── */}
        <div className="hidden md:flex md:flex-col md:justify-between bg-orange-500 text-white p-10 md:w-5/12 relative overflow-hidden">
          {/* decorative circles */}
          <span className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-white/10" />
          <span className="absolute -bottom-10 -right-10 w-48 h-48 rounded-full bg-white/10" />

          {/* brand */}
          <div className="flex items-center gap-3 z-10 relative">
            <div className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center">
              <ShoppingCart size={18} className="text-white" />
            </div>
            <span className="text-xl font-semibold tracking-tight">
              Fresh<span className="opacity-70">Mart</span>
            </span>
          </div>

          {/* main copy */}
          <div className="z-10 relative space-y-5">
            <div>
              <h2 className="text-2xl font-semibold leading-snug mb-2">
                Fresh groceries,<br />delivered to your door
              </h2>
              <p className="text-white/70 text-sm leading-relaxed">
                Join over 50,000 happy customers who save time and money
                shopping with FreshMart.
              </p>
            </div>

            {/* perks */}
            <div className="space-y-3">
              {PERKS.map(({ Icon, title, sub }) => (
                <div key={title} className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-white/15 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon size={15} className="text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">{title}</p>
                    <p className="text-xs text-white/60">{sub}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* mini shelf */}
            <div className="bg-white/10 rounded-xl p-4">
              <div className="flex gap-2 justify-between">
                {SHELF_ITEMS.map(({ emoji, name, price }) => (
                  <div
                    key={name}
                    className="bg-white/15 rounded-lg flex flex-col items-center gap-1 py-2 px-1 flex-1"
                  >
                    <span className="text-xl">{emoji}</span>
                    <span className="text-[10px] text-white/80 text-center leading-tight">{name}</span>
                    <span className="text-[11px] font-medium">{price}</span>
                  </div>
                ))}
              </div>
              <p className="text-center text-[11px] text-white/50 mt-3">Fresh picks today</p>
            </div>
          </div>
        </div>

        {/* ── RIGHT PANEL ── */}
        <div className="flex-1 bg-white flex flex-col justify-center px-8 py-10 md:px-12">

          {/* mobile brand */}
          <div className="flex md:hidden items-center gap-2 mb-6">
            <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
              <ShoppingCart size={16} className="text-white" />
            </div>
            <span className="text-lg font-semibold text-gray-800">
              Fresh<span className="text-orange-500">Mart</span>
            </span>
          </div>

          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-800">Create your account</h1>
            <p className="text-gray-400 text-sm mt-1">Start shopping in seconds — it's free.</p>
          </div>

          {/* step dots */}
          <div className="flex gap-1.5 mb-7">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className={`h-1 rounded-full transition-all duration-300 ${
                  i === 0 ? "w-7 bg-orange-500" : "w-3.5 bg-gray-200"
                }`}
              />
            ))}
          </div>

          {/* error */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl px-4 py-3 mb-5">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">

            {/* name */}
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1.5">
                Full name
              </label>
              <div className="relative">
                <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300" />
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={set("name")}
                  placeholder="Ahmad Raza"
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50
                             text-sm text-gray-800 placeholder-gray-300
                             focus:outline-none focus:ring-2 focus:ring-orange-400/30 focus:border-orange-400
                             transition"
                />
              </div>
            </div>

            {/* email */}
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1.5">
                Email address
              </label>
              <div className="relative">
                <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300" />
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={set("email")}
                  placeholder="you@example.com"
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50
                             text-sm text-gray-800 placeholder-gray-300
                             focus:outline-none focus:ring-2 focus:ring-orange-400/30 focus:border-orange-400
                             transition"
                />
              </div>
            </div>

            {/* password */}
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300" />
                <input
                  type={showPw ? "text" : "password"}
                  required
                  minLength={8}
                  value={form.password}
                  onChange={set("password")}
                  placeholder="Min. 8 characters"
                  className="w-full pl-9 pr-10 py-2.5 rounded-xl border border-gray-200 bg-gray-50
                             text-sm text-gray-800 placeholder-gray-300
                             focus:outline-none focus:ring-2 focus:ring-orange-400/30 focus:border-orange-400
                             transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPw((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-300 hover:text-gray-500 transition"
                  aria-label="Toggle password visibility"
                >
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>

              {/* strength bars */}
              {form.password && (
                <div className="flex gap-1 mt-2">
                  {[0, 1, 2, 3].map((i) => (
                    <span
                      key={i}
                      className={`h-1 flex-1 rounded-full transition-all duration-300 ${barColor(strength, i)}`}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* terms */}
            <div className="flex items-start gap-2.5 pt-1">
              <input
                type="checkbox"
                id="terms"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="mt-0.5 accent-orange-500 cursor-pointer flex-shrink-0"
              />
              <label htmlFor="terms" className="text-xs text-gray-400 leading-relaxed cursor-pointer">
                I agree to the{" "}
                <Link to="/policy" className="text-orange-500 hover:underline">
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link to="/policy" className="text-orange-500 hover:underline">
                  Privacy Policy
                </Link>
                . You may receive promotional emails you can unsubscribe from anytime.
              </label>
            </div>

            <button
              type="submit"
              disabled={loading || !agreed}
              className="w-full flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600
                         disabled:opacity-50 disabled:cursor-not-allowed
                         text-white font-medium text-sm py-3 rounded-xl transition active:scale-[0.98]"
            >
              <UserPlus size={16} />
              {loading ? "Creating account…" : "Create account"}
            </button>
          </form>

          {/* divider */}
          <div className="flex items-center gap-3 my-5">
            <hr className="flex-1 border-gray-100" />
            <span className="text-xs text-gray-300">or continue with</span>
            <hr className="flex-1 border-gray-100" />
          </div>

          {/* social */}
          <div className="flex gap-3">
            {[
              {
                label: "Google",
                icon: (
                  <svg viewBox="0 0 24 24" className="w-4 h-4">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                ),
              },
              {
                label: "Facebook",
                icon: (
                  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="#1877F2">
                    <path d="M24 12.073C24 5.404 18.627 0 12 0S0 5.404 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047v-2.66c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.235 2.686.235v2.97h-1.514c-1.491 0-1.956.93-1.956 1.874v2.278h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z"/>
                  </svg>
                ),
              },
            ].map(({ label, icon }) => (
              <button
                key={label}
                type="button"
                className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl
                           border border-gray-200 bg-gray-50 hover:bg-white hover:border-gray-300
                           text-sm text-gray-500 transition"
              >
                {icon}
                {label}
              </button>
            ))}
          </div>

          <p className="text-center text-sm text-gray-400 mt-6">
            Already have an account?{" "}
            <Link to="/login" className="text-orange-500 font-medium hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}