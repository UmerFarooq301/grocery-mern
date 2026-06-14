import { useEffect, useState, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal, X } from "lucide-react";
import { productAPI, categoryAPI } from "../../services/api.js";
import ProductGrid from "../../components/product/ProductGrid.jsx";
import Pagination from "../../components/ui/Pagination.jsx";
import { useDebounce } from "../../hooks/index.js";
import { SORT_OPTIONS } from "../../constants/index.js";

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const [filters, setFilters] = useState({
    search: searchParams.get("search") || "",
    category: searchParams.get("category") || "",
    minPrice: searchParams.get("minPrice") || "",
    maxPrice: searchParams.get("maxPrice") || "",
    inStock: searchParams.get("inStock") || "",
    featured: searchParams.get("featured") || "",
    sort: searchParams.get("sort") || "newest",
    page: parseInt(searchParams.get("page")) || 1,
  });

  const debouncedSearch = useDebounce(filters.search, 400);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const params = { ...filters, search: debouncedSearch };
      Object.keys(params).forEach((k) => { if (!params[k]) delete params[k]; });
      const res = await productAPI.getAll(params);
      setProducts(res.data.data.products);
      setPagination(res.data.data.pagination);
    } catch {
    } finally {
      setLoading(false);
    }
  }, [filters, debouncedSearch]);

  useEffect(() => { fetchProducts(); }, [fetchProducts]);

  useEffect(() => {
    categoryAPI.getAll().then((res) => setCategories(res.data.data));
  }, []);

  const updateFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value, page: 1 }));
  };

  const clearFilters = () => {
    setFilters({ search: "", category: "", minPrice: "", maxPrice: "", inStock: "", featured: "", sort: "newest", page: 1 });
    setSearchParams({});
  };

  const hasActiveFilters = filters.category || filters.minPrice || filters.maxPrice || filters.inStock || filters.featured || filters.search;

  const FilterPanel = () => (
    <div className="space-y-5">
      <div>
        <p className="label">Category</p>
        <div className="space-y-1.5">
          <button
            onClick={() => updateFilter("category", "")}
            className={`w-full text-left text-sm px-3 py-2 rounded-lg transition-colors ${!filters.category ? "bg-primary-50 text-primary-600 font-medium" : "text-gray-600 hover:bg-gray-50"}`}
          >
            All Categories
          </button>
          {categories.map((cat) => (
            <button
              key={cat._id}
              onClick={() => updateFilter("category", cat._id)}
              className={`w-full text-left text-sm px-3 py-2 rounded-lg transition-colors ${filters.category === cat._id ? "bg-primary-50 text-primary-600 font-medium" : "text-gray-600 hover:bg-gray-50"}`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      <div className="divider" />

      <div>
        <p className="label">Price Range (PKR)</p>
        <div className="flex gap-2">
          <input
            type="number"
            placeholder="Min"
            value={filters.minPrice}
            onChange={(e) => updateFilter("minPrice", e.target.value)}
            className="input text-sm py-2"
          />
          <input
            type="number"
            placeholder="Max"
            value={filters.maxPrice}
            onChange={(e) => updateFilter("maxPrice", e.target.value)}
            className="input text-sm py-2"
          />
        </div>
      </div>

      <div className="divider" />

      <div className="space-y-2">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={filters.inStock === "true"}
            onChange={(e) => updateFilter("inStock", e.target.checked ? "true" : "")}
            className="w-4 h-4 accent-primary-500"
          />
          <span className="text-sm text-gray-700">In Stock Only</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={filters.featured === "true"}
            onChange={(e) => updateFilter("featured", e.target.checked ? "true" : "")}
            className="w-4 h-4 accent-primary-500"
          />
          <span className="text-sm text-gray-700">Featured Only</span>
        </label>
      </div>

      {hasActiveFilters && (
        <button onClick={clearFilters} className="btn-outline btn-sm w-full">
          <X size={14} /> Clear Filters
        </button>
      )}
    </div>
  );

  return (
    <div className="page-wrapper">
      <div className="bg-white border-b border-gray-100">
        <div className="container-pad py-4 flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
          <div>
            <h1 className="section-title">All Products</h1>
            {pagination && (
              <p className="text-sm text-gray-400 mt-0.5">{pagination.total} products found</p>
            )}
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <input
              type="text"
              placeholder="Search products..."
              value={filters.search}
              onChange={(e) => updateFilter("search", e.target.value)}
              className="input text-sm py-2 flex-1 sm:w-56"
            />
            <select
              value={filters.sort}
              onChange={(e) => updateFilter("sort", e.target.value)}
              className="input text-sm py-2 w-auto"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
            <button
              onClick={() => setFiltersOpen((v) => !v)}
              className={`lg:hidden btn-secondary btn-sm flex-shrink-0 ${hasActiveFilters ? "border-primary-400 text-primary-600" : ""}`}
            >
              <SlidersHorizontal size={15} />
            </button>
          </div>
        </div>
      </div>

      {filtersOpen && (
        <div className="lg:hidden bg-white border-b border-gray-100 px-4 py-4">
          <FilterPanel />
        </div>
      )}

      <div className="container-pad py-6">
        <div className="flex gap-6">
          <aside className="hidden lg:block w-56 flex-shrink-0">
            <div className="card p-4 sticky top-24">
              <p className="font-semibold text-gray-800 mb-4">Filters</p>
              <FilterPanel />
            </div>
          </aside>

          <div className="flex-1 min-w-0">
            <ProductGrid products={products} loading={loading} />
            <Pagination
              pagination={pagination}
              onPageChange={(p) => setFilters((prev) => ({ ...prev, page: p }))}
            />
          </div>
        </div>
      </div>
    </div>
  );
}