import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, Search, ImagePlus } from "lucide-react";
import { productAPI, categoryAPI } from "../../services/api.js";
import { formatPrice, truncate } from "../../utils/index.js";
import Spinner from "../../components/ui/Spinner.jsx";
import Pagination from "../../components/ui/Pagination.jsx";
import toast from "react-hot-toast";

const EMPTY_FORM = { name: "", description: "", price: "", discountPrice: "", category: "", brand: "", unit: "", stock: "", isFeatured: false, tags: "" };

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [imageFiles, setImageFiles] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);
  const [formLoading, setFormLoading] = useState(false);

  const fetchProducts = () => {
    setLoading(true);
    productAPI.getAll({ page, search })
      .then((res) => {
        setProducts(res.data.data.products);
        setPagination(res.data.data.pagination);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchProducts(); }, [page, search]);

  useEffect(() => {
    categoryAPI.getAllAdmin().then((res) => setCategories(res.data.data));
  }, []);

  const openCreate = () => {
    setEditingProduct(null);
    setForm(EMPTY_FORM);
    setImageFiles([]);
    setImagePreviews([]);
    setShowForm(true);
  };

  const openEdit = (product) => {
    setEditingProduct(product);
    setForm({
      name: product.name,
      description: product.description,
      price: product.price,
      discountPrice: product.discountPrice || "",
      category: product.category?._id || "",
      brand: product.brand || "",
      unit: product.unit,
      stock: product.stock,
      isFeatured: product.isFeatured,
      tags: product.tags?.join(", ") || "",
    });
    setImageFiles([]);
    setImagePreviews(product.images?.map((i) => i.url) || []);
    setShowForm(true);
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;
    setImageFiles(files);
    setImagePreviews(files.map((f) => URL.createObjectURL(f)));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormLoading(true);
    try {
      const formData = new FormData();
      Object.entries(form).forEach(([key, value]) => {
        formData.append(key, value);
      });
      imageFiles.forEach((file) => formData.append("images", file));

      if (editingProduct) {
        await productAPI.update(editingProduct._id, formData);
        toast.success("Product updated");
      } else {
        await productAPI.create(formData);
        toast.success("Product created");
      }
      setShowForm(false);
      fetchProducts();
    } catch {
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this product?")) return;
    try {
      await productAPI.delete(id);
      toast.success("Product deleted");
      fetchProducts();
    } catch {}
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-bold text-gray-800">Products</h1>
        <button onClick={openCreate} className="btn-primary btn-sm">
          <Plus size={15} /> Add Product
        </button>
      </div>

      {showForm && (
        <div className="card p-5 mb-6">
          <h2 className="font-bold text-gray-800 mb-4">{editingProduct ? "Edit Product" : "Add Product"}</h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="label">Product Name</label>
              <input required value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} className="input" />
            </div>
            <div className="sm:col-span-2">
              <label className="label">Description</label>
              <textarea required rows={3} value={form.description} onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))} className="input resize-none" />
            </div>
            <div>
              <label className="label">Price (PKR)</label>
              <input required type="number" min={0} value={form.price} onChange={(e) => setForm((p) => ({ ...p, price: e.target.value }))} className="input" />
            </div>
            <div>
              <label className="label">Discount Price <span className="text-gray-400">(Optional)</span></label>
              <input type="number" min={0} value={form.discountPrice} onChange={(e) => setForm((p) => ({ ...p, discountPrice: e.target.value }))} className="input" />
            </div>
            <div>
              <label className="label">Category</label>
              <select required value={form.category} onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))} className="input">
                <option value="">Select category</option>
                {categories.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Unit</label>
              <input required value={form.unit} onChange={(e) => setForm((p) => ({ ...p, unit: e.target.value }))} className="input" placeholder="e.g. kg, litre, piece" />
            </div>
            <div>
              <label className="label">Stock</label>
              <input required type="number" min={0} value={form.stock} onChange={(e) => setForm((p) => ({ ...p, stock: e.target.value }))} className="input" />
            </div>
            <div>
              <label className="label">Brand <span className="text-gray-400">(Optional)</span></label>
              <input value={form.brand} onChange={(e) => setForm((p) => ({ ...p, brand: e.target.value }))} className="input" />
            </div>
            <div className="sm:col-span-2">
              <label className="label">Tags <span className="text-gray-400">(comma-separated, optional)</span></label>
              <input value={form.tags} onChange={(e) => setForm((p) => ({ ...p, tags: e.target.value }))} className="input" placeholder="fresh, organic, seasonal" />
            </div>
            <div className="sm:col-span-2">
              <label className="label">Product Images <span className="text-gray-400">(up to 5)</span></label>
              <div className="flex items-center gap-3 flex-wrap">
                {imagePreviews.map((src, i) => (
                  <img key={i} src={src} alt="" className="w-16 h-16 rounded-xl object-cover border border-gray-200" />
                ))}
                <label className="flex items-center gap-2 cursor-pointer btn-secondary btn-sm">
                  <ImagePlus size={15} />
                  {imagePreviews.length > 0 ? "Change Images" : "Upload Images"}
                  <input type="file" accept="image/*" multiple onChange={handleImageChange} className="hidden" />
                </label>
              </div>
            </div>
            <div className="sm:col-span-2">
              <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                <input type="checkbox" checked={form.isFeatured} onChange={(e) => setForm((p) => ({ ...p, isFeatured: e.target.checked }))} className="accent-primary-500" />
                Featured product (shown on homepage)
              </label>
            </div>
            <div className="sm:col-span-2 flex gap-2">
              <button type="submit" disabled={formLoading} className="btn-primary btn-sm">
                {formLoading ? "Saving..." : editingProduct ? "Update Product" : "Create Product"}
              </button>
              <button type="button" onClick={() => setShowForm(false)} className="btn-secondary btn-sm">Cancel</button>
            </div>
          </form>
        </div>
      )}

      <div className="flex items-center gap-3 mb-4">
        <div className="relative flex-1 max-w-sm">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            className="input pl-9 text-sm py-2"
          />
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-16"><Spinner size="lg" /></div>
      ) : (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  {["Product", "Category", "Price", "Stock", "Featured", "Actions"].map((h) => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {products.map((product) => (
                  <tr key={product._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-gray-100 overflow-hidden flex-shrink-0">
                          {product.images?.[0]?.url ? (
                            <img src={product.images[0].url} alt={product.name} className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-lg">🥦</div>
                          )}
                        </div>
                        <span className="font-medium text-gray-800">{truncate(product.name, 35)}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-500">{product.category?.name}</td>
                    <td className="px-4 py-3 font-semibold text-gray-800">{formatPrice(product.price)}</td>
                    <td className="px-4 py-3">
                      <span className={`badge ${product.stock === 0 ? "badge-danger" : product.stock <= 10 ? "badge-warning" : "badge-success"}`}>
                        {product.stock}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      {product.isFeatured && <span className="badge-primary">Yes</span>}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <button onClick={() => openEdit(product)} className="text-gray-400 hover:text-primary-500 transition-colors">
                          <Pencil size={15} />
                        </button>
                        <button onClick={() => handleDelete(product._id)} className="text-gray-400 hover:text-red-500 transition-colors">
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {products.length === 0 && (
                  <tr><td colSpan={6} className="px-4 py-12 text-center text-gray-400">No products found</td></tr>
                )}
              </tbody>
            </table>
          </div>
          <div className="p-4 border-t border-gray-100">
            <Pagination pagination={pagination} onPageChange={setPage} />
          </div>
        </div>
      )}
    </div>
  );
}