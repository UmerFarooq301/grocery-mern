import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAppDispatch, useAuth } from "../../hooks/index.js";
import { loginUser, clearError } from "../../features/auth/authSlice.js";
import {
  ShoppingCart,
  Mail,
  Lock,
  Eye,
  EyeOff,
} from "lucide-react";

export default function LoginPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, loading, error } = useAuth();

  const [form, setForm] = useState({ email: "", password: "" });
  const [showPw, setShowPw] = useState(false);
  const [remember, setRemember] = useState(false);

  const from = location.state?.from?.pathname || "/";

  useEffect(() => {
    if (isAuthenticated) navigate(from, { replace: true });
    return () => dispatch(clearError());
  }, [isAuthenticated, navigate, from, dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(loginUser({ ...form, remember }));
  };

  const set = (key) => (e) =>
    setForm((p) => ({ ...p, [key]: e.target.value }));

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-gray-50 overflow-hidden">

      {/* ================= LEFT HERO ================= */}
      <div className="relative md:w-3/5 w-full bg-gradient-to-br from-orange-500 via-orange-400 to-orange-600 text-white p-10 md:p-16 flex flex-col justify-between">

        {/* floating blobs */}
        <div className="absolute -top-20 -left-20 w-72 h-72 bg-white/10 rounded-full blur-2xl" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-white/10 rounded-full blur-2xl" />

        {/* floating emojis */}
        <div className="absolute top-10 right-10 text-2xl animate-bounce">🍎</div>
        <div className="absolute bottom-20 left-10 text-2xl animate-bounce">🥕</div>
        <div className="absolute top-1/2 right-1/4 text-2xl animate-pulse">🥛</div>
        <div className="absolute bottom-10 right-1/3 text-2xl">🍞</div>

        {/* brand */}
        <div className="flex items-center gap-3 z-10">
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
            <ShoppingCart className="text-white" size={18} />
          </div>
          <h1 className="text-xl font-bold">
            Fresh<span className="opacity-80">Mart</span>
          </h1>
        </div>

        {/* hero content */}
        <div className="z-10 mt-10">
          <h2 className="text-4xl font-bold leading-snug">
            Fresh Groceries <br /> Delivered to Your Doorstep
          </h2>
          <p className="mt-4 text-white/80 text-sm max-w-md">
            Experience the fastest and freshest grocery delivery service.
            From farm to table — FreshMart brings quality to your home.
          </p>

          {/* feature cards */}
          <div className="grid gap-3 mt-8">

            {[
              { title: "Farm Fresh Products", icon: "🌱" },
              { title: "Fast Delivery", icon: "🚚" },
              { title: "Best Prices", icon: "💰" },
            ].map((f) => (
              <div
                key={f.title}
                className="flex items-center gap-3 bg-white/15 backdrop-blur-md rounded-xl px-4 py-3 border border-white/20 hover:bg-white/20 transition"
              >
                <span className="text-xl">{f.icon}</span>
                <p className="text-sm font-medium">{f.title}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ================= RIGHT LOGIN ================= */}
      <div className="md:w-2/5 w-full flex items-center justify-center p-6 md:p-10 bg-white">

        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-gray-100 p-8">

          {/* logo */}
          <div className="flex items-center gap-2 mb-6">
            <div className="w-9 h-9 bg-orange-500 rounded-xl flex items-center justify-center">
              <ShoppingCart size={16} className="text-white" />
            </div>
            <span className="font-semibold text-gray-800">
              Fresh<span className="text-orange-500">Mart</span>
            </span>
          </div>

          {/* heading */}
          <h2 className="text-2xl font-bold text-gray-800">
            Welcome Back
          </h2>
          <p className="text-sm text-gray-400 mt-1 mb-6">
            Sign in to continue your shopping journey
          </p>

          {/* error */}
          {error && (
            <div className="bg-red-50 text-red-600 border border-red-200 text-sm p-3 rounded-xl mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">

            {/* email */}
            <div>
              <label className="text-sm text-gray-600">Email</label>
              <div className="relative mt-1">
                <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={set("email")}
                  placeholder="you@example.com"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50
                  focus:outline-none focus:ring-2 focus:ring-orange-300 focus:border-orange-400 transition"
                />
              </div>
            </div>

            {/* password */}
            <div>
              <label className="text-sm text-gray-600">Password</label>
              <div className="relative mt-1">
                <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type={showPw ? "text" : "password"}
                  required
                  value={form.password}
                  onChange={set("password")}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-gray-200 bg-gray-50
                  focus:outline-none focus:ring-2 focus:ring-orange-300 focus:border-orange-400 transition"
                />

                <button
                  type="button"
                  onClick={() => setShowPw((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* remember + forgot */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-gray-500">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="accent-orange-500"
                />
                Remember me
              </label>

              <Link
                to="/forgot-password"
                className="text-orange-500 hover:underline"
              >
                Forgot Password?
              </Link>
            </div>

            {/* button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-xl font-medium transition active:scale-[0.98] shadow-md"
            >
              {loading ? "Signing in..." : "Login"}
            </button>
          </form>

          {/* register */}
          <p className="text-center text-sm text-gray-400 mt-6">
            Don’t have an account?{" "}
            <Link to="/register" className="text-orange-500 font-medium hover:underline">
              Create Account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}