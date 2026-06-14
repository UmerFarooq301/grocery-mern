import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, ToggleLeft, ToggleRight, ImagePlus } from "lucide-react";
import { categoryAPI } from "../../services/api.js";
import Spinner from "../../components/ui/Spinner.jsx";
import toast from "react-hot-toast";

const EMPTY_FORM = { name: "", description: "", sortOrder: 0 };

export default function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [formLoading, setFormLoading] = useState(false);

  const fetchCategories = () => {
    setLoading(true);
    categoryAPI.getAllAdmin()
      .then((res) => setCategories(res.data.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchCategories(); }, []);

  const openCreate = () => {
    setEditingCategory(null);
    setForm(EMPTY_FORM);
    setImageFile(null);
    setImagePreview("");
    setShowForm(true);
  };

  const openEdit = (cat) => {
    setEditingCategory(cat);
    setForm({ name: cat.name, description: cat.description || "", sortOrder: cat.sortOrder || 0 });
    setImageFile(null);
    setImagePreview(cat.image?.url || "");
    setShowForm(true);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormLoading(true);
    try {
      const formData = new FormData();
      formData.append("name", form.name);
      formData.append("description", form.description);
      formData.append("sortOrder", form.sortOrder);
      if (imageFile) formData.append("images", imageFile);

      if (editingCategory) {
        await categoryAPI.update(editingCategory._id, formData);
        toast.success("Category updated");
      } else {
        await categoryAPI.create(formData);
        toast.success("Category created");
      }
      setShowForm(false);
      fetchCategories();
    } catch {
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this category?")) return;
    try {
      await categoryAPI.delete(id);
      toast.success("Category deleted");
      fetchCategories();
    } catch {}
  };

  const handleToggle = async (id) => {
    try {
      await categoryAPI.toggle(id);
      fetchCategories();
    } catch {}
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-bold text-gray-800">Categories</h1>
        <button onClick={openCreate} className="btn-primary btn-sm">
          <Plus size={15} /> Add Category
        </button>
      </div>

      {showForm && (
        <div className="card p-5 mb-6">
          <h2 className="font-bold text-gray-800 mb-4">{editingCategory ? "Edit Category" : "Add Category"}</h2>
          <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
            <div>
              <label className="label">Category Name</label>
              <input required value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} className="input" />
            </div>
            <div>
              <label className="label">Description <span className="text-gray-400">(Optional)</span></label>
              <input value={form.description} onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))} className="input" />
            </div>
            <div>
              <label className="label">Sort Order</label>
              <input type="number" min={0} value={form.sortOrder} onChange={(e) => setForm((p) => ({ ...p, sortOrder: e.target.value }))} className="input" />
            </div>
            <div>
              <label className="label">Category Image <span className="text-gray-400">(Optional)</span></label>
              <div className="flex items-center gap-4">
                {imagePreview && (
                  <img src={imagePreview} alt="preview" className="w-16 h-16 rounded-xl object-cover border border-gray-200" />
                )}
                <label className="flex items-center gap-2 cursor-pointer btn-secondary btn-sm">
                  <ImagePlus size={15} />
                  {imagePreview ? "Change Image" : "Upload Image"}
                  <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
                </label>
              </div>
            </div>
            <div className="flex gap-2">
              <button type="submit" disabled={formLoading} className="btn-primary btn-sm">
                {formLoading ? "Saving..." : editingCategory ? "Update" : "Create"}
              </button>
              <button type="button" onClick={() => setShowForm(false)} className="btn-secondary btn-sm">Cancel</button>
            </div>
          </form>
        </div>
      )}

      {loading ? (
        <div className="flex justify-center py-16"><Spinner size="lg" /></div>
      ) : (
        <div className="card overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                {["Category", "Slug", "Status", "Sort", "Actions"].map((h) => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {categories.map((cat) => (
                <tr key={cat._id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-gray-100 overflow-hidden flex-shrink-0">
                        {cat.image?.url ? (
                          <img src={cat.image.url} alt={cat.name} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-lg">🥕</div>
                        )}
                      </div>
                      <span className="font-medium text-gray-800">{cat.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-400 font-mono text-xs">{cat.slug}</td>
                  <td className="px-4 py-3">
                    <span className={`badge ${cat.isActive ? "badge-success" : "badge-gray"}`}>
                      {cat.isActive ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-500">{cat.sortOrder}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button onClick={() => handleToggle(cat._id)} className="text-gray-400 hover:text-primary-500 transition-colors">
                        {cat.isActive ? <ToggleRight size={17} className="text-primary-500" /> : <ToggleLeft size={17} />}
                      </button>
                      <button onClick={() => openEdit(cat)} className="text-gray-400 hover:text-primary-500 transition-colors">
                        <Pencil size={15} />
                      </button>
                      <button onClick={() => handleDelete(cat._id)} className="text-gray-400 hover:text-red-500 transition-colors">
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {categories.length === 0 && (
                <tr><td colSpan={5} className="px-4 py-12 text-center text-gray-400">No categories yet</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}