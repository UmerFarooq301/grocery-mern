import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  ShoppingCart, Heart, User, Menu, X, Search,
  LogOut, ChevronDown, ShieldCheck, ChevronRight, Phone,
} from "lucide-react";
import { useAppDispatch, useAuth, useCart, useWishlist } from "../../hooks/index.js";
import { logoutUser } from "../../features/auth/authSlice.js";
import { resetCart } from "../../features/cart/cartSlice.js";
import { getInitials } from "../../utils/index.js";

const NAV_LINKS = [
  { to: "/shop", label: "Shop" },
  { to: "/shop?category=all", label: "Categories", hasArrow: true },
  { to: "/shop?sort=discount", label: "Deals" },
  { to: "/shop?inStock=true", label: "Fresh Produce" },
  { to: "/about", label: "About" },
];

const RIGHT_LINKS = [
  { to: "/policy", label: "Policy" },
  { to: "/faq", label: "FAQ's" },
  { to: "/contact", icon: <Phone size={12} />, label: "Help & Support" },
];

export default function Navbar() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  const { totalItems } = useCart();
  const { products: wishlistProducts } = useWishlist();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
      setMobileOpen(false);
    }
  };

  const handleLogout = async () => {
    await dispatch(logoutUser());
    dispatch(resetCart());
    setDropdownOpen(false);
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-50">

      {/* ── TOP ROW — orange background ─────────────────── */}
      <div className="bg-gradient-to-r from-orange-400 via-orange-600 to-orange-400 shadow-md">
        <div className="container-pad">
          <div className="flex items-center justify-between h-[68px] gap-6">

            {/* Brand */}
            <Link to="/" className="flex items-center gap-2.5 flex-shrink-0">
              <div className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center text-lg">
                🛒
              </div>
              <span className="text-white font-black text-xl tracking-tight leading-none">
                Fresh<span className="text-orange-100">Mart</span>
              </span>
            </Link>

            {/* Search — center, grows */}
            <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-xl">
              <div className="relative w-full">
                <Search
                  size={15}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                />
                <input
                  type="text"
                  placeholder="Search Grocery Items..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-14 py-2.5 rounded-xl bg-white text-gray-800 placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-white/60 shadow-md"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 bg-orange-500 hover:bg-orange-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold transition-colors"
                >
                  Search
                </button>
              </div>
            </form>

            {/* Right actions */}
            <div className="flex items-center gap-1">

              {/* Wishlist */}
              <Link
                to={isAuthenticated ? "/account/wishlist" : "/login"}
                className="hidden md:flex flex-col items-center gap-0.5 px-3 py-2 rounded-xl text-white hover:bg-white/15 transition-colors group"
              >
                <div className="relative">
                  <Heart size={20} className="group-hover:fill-white/40 transition-colors" />
                  {wishlistProducts.length > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 bg-white text-orange-500 text-[9px] font-black rounded-full w-4 h-4 flex items-center justify-center">
                      {wishlistProducts.length}
                    </span>
                  )}
                </div>
                <span className="text-[10px] font-semibold uppercase tracking-wide leading-none">Loved</span>
              </Link>

              {/* Cart */}
              <Link
                to="/cart"
                className="hidden md:flex flex-col items-center gap-0.5 px-3 py-2 rounded-xl text-white hover:bg-white/15 transition-colors"
              >
                <div className="relative">
                  <ShoppingCart size={20} />
                  {totalItems > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 bg-white text-orange-500 text-[9px] font-black rounded-full w-4 h-4 flex items-center justify-center">
                      {totalItems > 99 ? "99+" : totalItems}
                    </span>
                  )}
                </div>
                <span className="text-[10px] font-semibold uppercase tracking-wide leading-none flex items-center gap-1">
                  Cart {totalItems > 0 && <span className="bg-white/25 text-white text-[9px] font-black rounded-full px-1.5 py-0.5 leading-none">{totalItems}</span>}
                </span>
              </Link>

              {/* User */}
              {isAuthenticated ? (
                <div className="relative hidden md:block">
                  <button
                    onClick={() => setDropdownOpen((v) => !v)}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl text-white hover:bg-white/15 transition-colors"
                  >
                    <div className="w-8 h-8 rounded-full bg-white/25 border-2 border-white/50 text-white flex items-center justify-center text-xs font-black overflow-hidden flex-shrink-0">
                      {user?.avatar?.url ? (
                        <img src={user.avatar.url} alt={user.name} className="w-full h-full object-cover" />
                      ) : (
                        getInitials(user?.name)
                      )}
                    </div>
                    <div className="text-left hidden lg:block">
                      <p className="text-[10px] text-orange-100 leading-none font-medium">Hello,</p>
                      <p className="text-sm font-bold text-white leading-tight max-w-[90px] truncate">
                        {user?.name?.split(" ")[0]}
                      </p>
                    </div>
                    <ChevronDown size={14} className="text-orange-200 hidden lg:block" />
                  </button>

                  {dropdownOpen && (
                    <>
                      <div className="fixed inset-0 z-10" onClick={() => setDropdownOpen(false)} />
                      <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden z-20">
                        <div className="bg-orange-50 px-4 py-3 border-b border-orange-100">
                          <p className="text-sm font-black text-gray-900 truncate">{user?.name}</p>
                          <p className="text-xs text-gray-500 truncate">{user?.email}</p>
                        </div>
                        {[
                          { to: "/account", icon: User, label: "My Profile" },
                          { to: "/account/orders", icon: ShoppingCart, label: "My Orders" },
                          { to: "/account/wishlist", icon: Heart, label: "Wishlist" },
                        ].map(({ to, icon: Icon, label }) => (
                          <Link
                            key={to}
                            to={to}
                            onClick={() => setDropdownOpen(false)}
                            className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 transition-colors"
                          >
                            <Icon size={15} className="text-gray-400" /> {label}
                          </Link>
                        ))}
                        {user?.role === "admin" && (
                          <Link
                            to="/admin"
                            onClick={() => setDropdownOpen(false)}
                            className="flex items-center gap-3 px-4 py-2.5 text-sm text-orange-600 font-semibold hover:bg-orange-50 transition-colors border-t border-orange-100"
                          >
                            <ShieldCheck size={15} /> Admin Panel
                          </Link>
                        )}
                        <div className="border-t border-gray-100">
                          <button
                            onClick={handleLogout}
                            className="flex items-center gap-3 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 w-full text-left transition-colors"
                          >
                            <LogOut size={15} /> Logout
                          </button>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              ) : (
                <div className="hidden md:flex items-center gap-2 ml-1">
                  <Link
                    to="/login"
                    className="px-4 py-2 text-sm font-semibold text-white border border-white/40 rounded-xl hover:bg-white/15 transition-colors"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="px-4 py-2 text-sm font-bold text-orange-600 bg-white rounded-xl hover:bg-orange-50 transition-colors shadow-md"
                  >
                    Sign Up
                  </Link>
                </div>
              )}

              {/* Mobile — cart + hamburger */}
              <Link to="/cart" className="relative md:hidden p-2 text-white">
                <ShoppingCart size={22} />
                {totalItems > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-white text-orange-500 text-[9px] font-black rounded-full w-4 h-4 flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </Link>
              <button
                onClick={() => setMobileOpen((v) => !v)}
                className="md:hidden p-2 text-white hover:bg-white/15 rounded-xl transition-colors"
              >
                {mobileOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ── BOTTOM NAV ROW — white ───────────────────────── */}
      <div className="hidden md:block bg-white border-b border-gray-200 shadow-sm">
        <div className="container-pad">
          <div className="flex items-center justify-between h-10">
            <nav className="flex items-center">
              {NAV_LINKS.map(({ to, label, hasArrow }) => (
                <NavLink
                  key={to}
                  to={to}
                  className={({ isActive }) =>
                    `flex items-center gap-1 px-4 h-10 text-sm font-medium border-b-2 transition-colors ${
                      isActive
                        ? "border-orange-500 text-orange-600"
                        : "border-transparent text-gray-600 hover:text-orange-600 hover:border-orange-300"
                    }`
                  }
                >
                  {label}
                  {hasArrow && <ChevronDown size={13} />}
                </NavLink>
              ))}
            </nav>
            <nav className="flex items-center">
            {RIGHT_LINKS.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `flex items-center gap-1 px-4 h-10 text-sm font-medium border-b-2 transition-colors ${
                    isActive
                      ? "border-orange-500 text-orange-600"
                      : "border-transparent text-gray-600 hover:text-orange-600 hover:border-orange-300"
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>
          </div>
        </div>
      </div>

      {/* ── MOBILE MENU ─────────────────────────────────── */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-orange-100 shadow-xl">
          <div className="container-pad py-4 space-y-1">
            <form onSubmit={handleSearch} className="mb-4">
              <div className="relative">
                <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search groceries..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                />
              </div>
            </form>

            {NAV_LINKS.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between px-4 py-3 text-sm font-semibold text-gray-700 hover:bg-orange-50 hover:text-orange-600 rounded-xl transition-colors"
              >
                {label} <ChevronRight size={15} className="text-gray-300" />
              </Link>
            ))}

            <div className="border-t border-gray-100 pt-3 mt-2">
              {isAuthenticated ? (
                <>
                  <div className="flex items-center gap-3 px-4 py-3 bg-orange-50 rounded-xl mb-3">
                    <div className="w-11 h-11 rounded-full bg-orange-500 text-white flex items-center justify-center font-black text-sm overflow-hidden flex-shrink-0">
                      {user?.avatar?.url ? (
                        <img src={user.avatar.url} alt={user.name} className="w-full h-full object-cover" />
                      ) : getInitials(user?.name)}
                    </div>
                    <div>
                      <p className="text-sm font-black text-gray-900">{user?.name}</p>
                      <p className="text-xs text-gray-500 truncate max-w-[180px]">{user?.email}</p>
                    </div>
                  </div>
                  {[
                    { to: "/account", label: "My Profile" },
                    { to: "/account/orders", label: "My Orders" },
                    { to: "/account/wishlist", label: "Wishlist" },
                  ].map(({ to, label }) => (
                    <Link
                      key={to}
                      to={to}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 rounded-xl"
                    >
                      {label} <ChevronRight size={15} className="text-gray-300" />
                    </Link>
                  ))}
                  {user?.role === "admin" && (
                    <Link
                      to="/admin"
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between px-4 py-3 text-sm font-semibold text-orange-600 hover:bg-orange-50 rounded-xl"
                    >
                      Admin Panel <ChevronRight size={15} />
                    </Link>
                  )}
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 w-full px-4 py-3 text-sm text-red-500 hover:bg-red-50 rounded-xl mt-1"
                  >
                    <LogOut size={15} /> Logout
                  </button>
                </>
              ) : (
                <div className="flex gap-3 pt-1">
                  <Link
                    to="/login"
                    onClick={() => setMobileOpen(false)}
                    className="flex-1 text-center py-3 text-sm font-bold text-orange-600 border-2 border-orange-500 rounded-xl hover:bg-orange-50 transition-colors"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setMobileOpen(false)}
                    className="flex-1 text-center py-3 text-sm font-black text-white bg-orange-500 rounded-xl hover:bg-orange-600 transition-colors"
                  >
                    Sign Up
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}