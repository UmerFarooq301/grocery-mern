import { useEffect, useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Plus, Minus, ShoppingCart, ChevronRight, Star } from "lucide-react";
import { categoryAPI, productAPI } from "../../services/api.js";
import { useDispatch } from "react-redux";
import { addToCart } from "../../features/cart/cartSlice.js";

// ── Helpers ──────────────────────────────────────────────
const formatPrice = (price) =>
  new Intl.NumberFormat("en-PK", { style: "currency", currency: "PKR", maximumFractionDigits: 0 }).format(price);

// ── Show All Button ───────────────────────────────────────
function ShowAllBtn({ to }) {
  return (
    <Link
      to={to}
      className="flex items-center gap-2 bg-gray-900 text-white text-sm font-semibold px-4 py-2 rounded-full hover:bg-gray-700 transition-colors whitespace-nowrap"
    >
      Show All <ChevronRight size={15} />
    </Link>
  );
}

// ── Product Card ──────────────────────────────────────────
function ProductCard({ product }) {
  const dispatch = useDispatch();
  const [qty, setQty] = useState(0);

  const handleAdd = (e) => {
  e.preventDefault();
  setQty(1);
  dispatch(addToCart({ productId: product._id, quantity: 1 }));
};

  const handleInc = (e) => {
  e.preventDefault();
  setQty((q) => q + 1);
  dispatch(addToCart({ productId: product._id, quantity: 1 }));
};

  const handleDec = (e) => {
    e.preventDefault();
    if (qty <= 1) { setQty(0); return; }
    setQty((q) => q - 1);
  };

  return (
    <Link
      to={`/product/${product.slug}`}
      className="bg-white rounded-2xl border border-gray-100 p-4 flex flex-col gap-3 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 group"
    >
      <div className="w-full aspect-square rounded-xl bg-gray-50 overflow-hidden flex items-center justify-center">
        {product.images?.[0]?.url ? (
          <img
            src={product.images[0].url}
            alt={product.name}
            className="w-full h-full object-contain p-3 group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <span className="text-5xl">🛒</span>
        )}
      </div>

      <div className="flex-1">
        <p className="text-xs text-gray-400 mb-0.5">Local Farmers</p>
        <h3 className="text-sm font-semibold text-gray-800 leading-tight line-clamp-2">{product.name}</h3>
      </div>

      <div>
        <div className="flex items-baseline gap-1 mb-3">
          <span className="text-lg font-extrabold text-gray-900">
            {formatPrice(product.discountPrice || product.price)}
          </span>
          <span className="text-xs text-gray-400">/ {product.unit || "kg"}</span>
          {product.discountPrice && product.discountPrice < product.price && (
            <span className="text-xs text-gray-400 line-through ml-1">{formatPrice(product.price)}</span>
          )}
        </div>

        {qty === 0 ? (
          <button
            onClick={handleAdd}
            className="w-full flex items-center justify-center gap-1.5 border border-gray-200 text-gray-700 text-xs font-semibold py-2 rounded-full hover:border-orange-500 hover:text-orange-500 transition-colors"
          >
            <Plus size={13} /> Add to Cart
          </button>
        ) : (
          <div
            onClick={(e) => e.preventDefault()}
            className="flex items-center justify-between bg-orange-500 rounded-full px-3 py-1.5"
          >
            <button onClick={handleDec} className="text-white hover:opacity-75">
              <Minus size={14} />
            </button>
            <span className="text-white text-sm font-bold">{qty}</span>
            <button onClick={handleInc} className="text-white hover:opacity-75">
              <Plus size={14} />
            </button>
          </div>
        )}
      </div>
    </Link>
  );
}

// ── Hero Slides ───────────────────────────────────────────
const SLIDES = [
  {
    tag: "Same-Day Delivery",
    title: "Fresh Groceries",
    highlight: "Delivered Fast",
    sub: "Shop from hundreds of fresh produce, dairy, bakery and pantry items.",
    bg: "from-orange-500 via-orange-600 to-orange-700",
    accent: "bg-orange-400/30",
  },
  {
    tag: "Now in Lahore",
    title: "Farm Fresh",
    highlight: "At Your Door",
    sub: "Handpicked vegetables, fruits and dairy delivered same day.",
    bg: "from-orange-600 via-red-500 to-orange-500",
    accent: "bg-red-400/30",
  },
];

function HeroSection({ categories }) {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setSlide((s) => (s + 1) % SLIDES.length), 5000);
    return () => clearInterval(t);
  }, []);

  const s = SLIDES[slide];

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) navigate(`/shop?search=${encodeURIComponent(search.trim())}`);
  };

  return (
    <section className={`bg-gradient-to-br ${s.bg} text-white relative overflow-hidden min-h-[420px] sm:min-h-[480px] transition-all duration-700`}>
      {/* decorative circles */}
      <div className="absolute top-[-80px] right-[-80px] w-[350px] h-[350px] rounded-full bg-white/5 pointer-events-none" />
      <div className="absolute bottom-[-60px] left-[30%] w-[220px] h-[220px] rounded-full bg-white/5 pointer-events-none" />

      <div className="container-pad py-14 sm:py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* Left */}
          <div>
            <span className={`inline-block ${s.accent} text-white text-xs font-bold px-3 py-1.5 rounded-full mb-5 uppercase tracking-wide`}>
              {s.tag}
            </span>
            <h1 className="text-4xl sm:text-6xl font-black leading-none mb-3 tracking-tight">
              {s.title} <br />
              <span className="text-orange-200">{s.highlight}</span>
            </h1>
            <p className="text-orange-100 text-sm sm:text-base mb-8 max-w-md leading-relaxed">{s.sub}</p>

            <form onSubmit={handleSearch} className="flex gap-2 max-w-md mb-6">
              <input
                type="text"
                placeholder="Search tomatoes, milk, bread..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="flex-1 px-4 py-3 rounded-2xl text-gray-800 placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-white/60 shadow-xl"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-white text-orange-600 font-extrabold rounded-2xl hover:bg-orange-50 transition-colors shadow-xl whitespace-nowrap text-sm"
              >
                Search
              </button>
            </form>

            <Link
              to="/shop"
              className="inline-flex items-center gap-2 bg-white text-orange-600 font-bold px-6 py-3 rounded-full hover:bg-orange-50 transition-colors shadow-lg text-sm"
            >
              Shop Now <ArrowRight size={16} />
            </Link>
          </div>

          {/* Right — floating product card */}
          {categories[0] && (
            <div className="hidden lg:flex justify-center">
              <div className="relative">
                <div className="w-52 bg-white/15 backdrop-blur-md rounded-3xl p-5 shadow-2xl border border-white/20">
                  <div className="w-full h-36 rounded-2xl bg-white/20 flex items-center justify-center mb-3 overflow-hidden">
                    {categories[0].image?.url ? (
                      <img src={categories[0].image.url} alt={categories[0].name} className="w-full h-full object-cover rounded-2xl" />
                    ) : (
                      <span className="text-6xl">🥬</span>
                    )}
                  </div>
                  <p className="text-white font-bold text-sm">{categories[0].name}</p>
                  <p className="text-orange-200 text-xs">Fresh & Organic</p>
                  <div className="flex items-center gap-1 mt-2">
                    {[1,2,3,4,5].map((i) => <Star key={i} size={10} className="text-yellow-300 fill-yellow-300" />)}
                    <span className="text-white/70 text-xs ml-1">4.9</span>
                  </div>
                </div>
                {/* floating badge */}
                <div className="absolute -top-3 -right-3 bg-yellow-400 text-gray-900 text-xs font-black px-3 py-1 rounded-full shadow-lg rotate-6">
                  Same-Day!
                </div>
              </div>
            </div>
          )}
        </div>

        {/* slide dots */}
        <div className="flex gap-2 mt-8">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => setSlide(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${i === slide ? "w-8 bg-white" : "w-3 bg-white/40"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Popular Categories ────────────────────────────────────
const CAT_COLORS = [
  "bg-blue-50", "bg-green-50", "bg-purple-50", "bg-pink-50",
  "bg-yellow-50", "bg-teal-50", "bg-orange-50", "bg-red-50",
];

function CategoriesSection({ categories }) {
  return (
    <section className="container-pad py-12">
      <div className="flex items-center justify-between mb-7">
        <h2 className="text-2xl font-black text-gray-900">Popular Categories</h2>
        <ShowAllBtn to="/shop" />
      </div>
      <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
        {categories.map((cat, i) => (
          <Link
            key={cat._id}
            to={`/shop?category=${cat._id}`}
            className={`flex-shrink-0 flex flex-col items-center gap-3 ${CAT_COLORS[i % CAT_COLORS.length]} rounded-2xl p-4 w-36 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 group border border-transparent hover:border-orange-200`}
          >
            <div className="w-20 h-20 rounded-xl overflow-hidden flex items-center justify-center bg-white shadow-sm">
              {cat.image?.url ? (
                <img src={cat.image.url} alt={cat.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              ) : (
                <span className="text-4xl">🥕</span>
              )}
            </div>
            <div className="text-center">
              <p className="text-sm font-bold text-gray-800 group-hover:text-orange-600 transition-colors leading-tight">{cat.name}</p>
              <p className="text-xs text-gray-400 mt-0.5">All Items</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

// ── Product Grid Section ──────────────────────────────────
function ProductSection({ title, products, to, loading }) {
  return (
    <section className="container-pad py-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-black text-gray-900">{title}</h2>
        <ShowAllBtn to={to} />
      </div>
      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {Array(5).fill(0).map((_, i) => (
            <div key={i} className="bg-white rounded-2xl border border-gray-100 p-4 animate-pulse">
              <div className="w-full aspect-square rounded-xl bg-gray-100 mb-3" />
              <div className="h-3 bg-gray-100 rounded mb-2 w-3/4" />
              <div className="h-4 bg-gray-100 rounded mb-3 w-1/2" />
              <div className="h-8 bg-gray-100 rounded-full" />
            </div>
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <ShoppingCart size={40} className="mx-auto mb-3 opacity-30" />
          <p className="text-sm">No products yet. Add some from the Admin Panel.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {products.map((p) => <ProductCard key={p._id} product={p} />)}
        </div>
      )}
    </section>
  );
}

// ── Tabbed Products (Weekly Best Selling) ─────────────────
function TabbedProductSection({ title, allProducts, categories }) {
  const [activeTab, setActiveTab] = useState("all");

  const tabs = [
    { id: "all", label: "All" },
    ...categories.slice(0, 6).map((c) => ({ id: c._id, label: c.name })),
  ];

  const filtered = activeTab === "all"
    ? allProducts.slice(0, 10)
    : allProducts.filter((p) => p.category?._id === activeTab || p.category === activeTab).slice(0, 10);

  return (
    <section className="container-pad py-6">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-2xl font-black text-gray-900">{title}</h2>
        <ShowAllBtn to="/shop" />
      </div>

      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-6 scrollbar-hide">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id)}
            className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
              activeTab === t.id
                ? "bg-orange-500 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="text-sm text-gray-400 text-center py-10">No products in this category yet.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {filtered.slice(0, 5).map((p) => <ProductCard key={p._id} product={p} />)}
        </div>
      )}
    </section>
  );
}

// ── Promo Banners ─────────────────────────────────────────
const PROMOS = [
  {
    bg: "bg-orange-500",
    title: "NEW HERE? ENJOY 10% OFF YOUR FIRST ORDER",
    sub: "Sign up today and get instant savings on your first grocery order.",
    emoji: "🛍️",
    to: "/register",
    cta: "Sign Up Now",
  },
  {
    bg: "bg-pink-500",
    title: "FREE DELIVERY ON ORDERS OVER RS. 2,000",
    sub: "Stock up on your weekly groceries and we'll deliver for free.",
    emoji: "🚚",
    to: "/shop",
    cta: "Shop Now",
  },
  {
    bg: "bg-yellow-400",
    title: "FRESH GROCERIES FOR YOUR FAMILY",
    sub: "We deliver everything you need straight to your door, daily.",
    emoji: "🏠",
    to: "/shop",
    cta: "Order Today",
    dark: true,
  },
];

function PromoBanners() {
  return (
    <section className="container-pad py-8">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {PROMOS.map((p) => (
          <div
            key={p.title}
            className={`${p.bg} rounded-2xl p-6 flex flex-col justify-between min-h-[200px] relative overflow-hidden`}
          >
            <div className="absolute bottom-0 right-4 text-8xl opacity-20 leading-none select-none pointer-events-none">
              {p.emoji}
            </div>
            <div className="relative z-10">
              <h3 className={`text-base font-black leading-tight mb-2 ${p.dark ? "text-gray-900" : "text-white"}`}>
                {p.title}
              </h3>
              <p className={`text-xs leading-relaxed mb-4 ${p.dark ? "text-gray-700" : "text-white/80"}`}>
                {p.sub}
              </p>
            </div>
            <Link
              to={p.to}
              className={`relative z-10 self-start flex items-center gap-1.5 text-xs font-bold px-4 py-2 rounded-full transition-colors ${
                p.dark
                  ? "bg-gray-900 text-white hover:bg-gray-700"
                  : "bg-white/20 text-white border border-white/40 hover:bg-white/30"
              }`}
            >
              {p.cta} <ArrowRight size={12} />
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}

// ── App Download Banner ───────────────────────────────────
function AppBanner() {
  return (
    <section className="container-pad py-8">
      <div className="bg-blue-50 rounded-3xl overflow-hidden">
        <div className="grid sm:grid-cols-2 items-center">
          <div className="p-8 sm:p-12">
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900 leading-tight mb-3">
              Ready To Fill Your Cart With Freshness?
            </h2>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              Shop farm-fresh groceries, daily essentials, and exclusive deals delivered straight to your door.
            </p>
            <div className="flex gap-3 flex-wrap">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 bg-gray-900 text-white font-bold px-5 py-2.5 rounded-xl hover:bg-gray-700 transition-colors text-sm"
              >
                🛒 Shop Now
              </Link>
              <Link
                to="/register"
                className="inline-flex items-center gap-2 border-2 border-gray-900 text-gray-900 font-bold px-5 py-2.5 rounded-xl hover:bg-gray-100 transition-colors text-sm"
              >
                Sign Up Free
              </Link>
            </div>
          </div>
          <div className="hidden sm:flex items-end justify-center h-48 sm:h-full pt-4 pr-6">
            <span className="text-9xl">🧺</span>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Main Component ────────────────────────────────────────
export default function HomePage() {
  const [categories, setCategories] = useState([]);
  const [featured, setFeatured] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [catRes, featRes, allRes] = await Promise.all([
          categoryAPI.getAll(),
          productAPI.getFeatured(10),
          productAPI.getAll({ limit: 20, sort: "newest" }),
        ]);
        setCategories(catRes.data.data.slice(0, 10));
        setFeatured(featRes.data.data);
        setAllProducts(allRes.data.data?.products || allRes.data.data || []);
      } catch {
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="bg-white min-h-screen">
      <HeroSection categories={categories} />

      {categories.length > 0 && <CategoriesSection categories={categories} />}

      <ProductSection
        title="Today's Fresh Picks"
        products={featured}
        to="/shop?featured=true"
        loading={loading}
      />

      <PromoBanners />

      {allProducts.length > 0 && (
        <TabbedProductSection
          title="Weekly Best Selling Items"
          allProducts={allProducts}
          categories={categories}
        />
      )}

      <ProductSection
        title="Most Selling Products"
        products={allProducts.slice(5, 10)}
        to="/shop"
        loading={loading}
      />

      <AppBanner />

      {featured.length > 0 && (
        <ProductSection
          title="Just For You"
          products={featured.slice(0, 5)}
          to="/shop?featured=true"
          loading={loading}
        />
      )}

      {/* bottom padding */}
      <div className="h-10" />
    </div>
  );
}