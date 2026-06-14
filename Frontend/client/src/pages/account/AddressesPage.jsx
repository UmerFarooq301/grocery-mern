import { useState, useEffect } from "react";
import { MapPin, Plus, Trash2, Star } from "lucide-react";
import { userAPI } from "../../services/api.js";
import toast from "react-hot-toast";

const PROVINCES = ["Punjab", "Sindh", "KPK", "Balochistan", "Gilgit-Baltistan", "AJK"];
const EMPTY_FORM = { label: "Home", street: "", city: "", province: "Sindh", postalCode: "", isDefault: false };

export default function AddressesPage() {
  const [addresses, setAddresses] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    userAPI.getAddresses().then((res) => setAddresses(res.data.data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await userAPI.addAddress(form);
      setAddresses(res.data.data);
      setForm(EMPTY_FORM);
      setShowForm(false);
      toast.success("Address added");
    } catch {
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      const res = await userAPI.deleteAddress(id);
      setAddresses(res.data.data);
      toast.success("Address removed");
    } catch {}
  };

  const handleSetDefault = async (id) => {
    try {
      const res = await userAPI.setDefaultAddress(id);
      setAddresses(res.data.data);
      toast.success("Default address updated");
    } catch {}
  };

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-5">
        <h2 className="font-bold text-gray-800 text-lg flex items-center gap-2">
          <MapPin size={18} className="text-primary-500" /> Addresses
        </h2>
        {addresses.length < 5 && (
          <button onClick={() => setShowForm((v) => !v)} className="btn-outline btn-sm">
            <Plus size={15} /> Add New
          </button>
        )}
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="border border-primary-100 bg-primary-50/30 rounded-xl p-4 mb-5 space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">Label</label>
              <input value={form.label} onChange={(e) => setForm((p) => ({ ...p, label: e.target.value }))} className="input text-sm py-2" placeholder="Home / Work" />
            </div>
            <div>
              <label className="label">Province</label>
              <select value={form.province} onChange={(e) => setForm((p) => ({ ...p, province: e.target.value }))} className="input text-sm py-2">
                {PROVINCES.map((p) => <option key={p}>{p}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="label">Street Address</label>
            <input required value={form.street} onChange={(e) => setForm((p) => ({ ...p, street: e.target.value }))} className="input text-sm py-2" placeholder="House #, Street, Area" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">City</label>
              <input required value={form.city} onChange={(e) => setForm((p) => ({ ...p, city: e.target.value }))} className="input text-sm py-2" />
            </div>
            <div>
              <label className="label">Postal Code</label>
              <input value={form.postalCode} onChange={(e) => setForm((p) => ({ ...p, postalCode: e.target.value }))} className="input text-sm py-2" />
            </div>
          </div>
          <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
            <input type="checkbox" checked={form.isDefault} onChange={(e) => setForm((p) => ({ ...p, isDefault: e.target.checked }))} className="accent-primary-500" />
            Set as default address
          </label>
          <div className="flex gap-2">
            <button type="submit" disabled={loading} className="btn-primary btn-sm">{loading ? "Saving..." : "Save Address"}</button>
            <button type="button" onClick={() => setShowForm(false)} className="btn-secondary btn-sm">Cancel</button>
          </div>
        </form>
      )}

      {addresses.length === 0 ? (
        <div className="text-center py-10">
          <MapPin size={36} className="text-gray-200 mx-auto mb-2" />
          <p className="text-gray-400 text-sm">No addresses saved yet</p>
        </div>
      ) : (
        <div className="space-y-3">
          {addresses.map((addr) => (
            <div key={addr._id} className={`p-4 rounded-xl border ${addr.isDefault ? "border-primary-300 bg-primary-50/40" : "border-gray-200"}`}>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-semibold text-gray-800">{addr.label}</span>
                    {addr.isDefault && <span className="badge-primary text-xs">Default</span>}
                  </div>
                  <p className="text-sm text-gray-500">{addr.street}, {addr.city}, {addr.province}</p>
                  {addr.postalCode && <p className="text-xs text-gray-400 mt-0.5">{addr.postalCode}</p>}
                </div>
                <div className="flex items-center gap-1.5">
                  {!addr.isDefault && (
                    <button onClick={() => handleSetDefault(addr._id)} className="text-xs text-primary-500 hover:text-primary-600 font-medium flex items-center gap-1">
                      <Star size={12} /> Default
                    </button>
                  )}
                  <button onClick={() => handleDelete(addr._id)} className="w-7 h-7 flex items-center justify-center text-gray-300 hover:text-red-400 transition-colors">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}