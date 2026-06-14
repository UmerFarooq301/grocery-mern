import { useState } from "react";
import { useAppDispatch, useAuth } from "../../hooks/index.js";
import { setUser } from "../../features/auth/authSlice.js";
import { userAPI } from "../../services/api.js";
import toast from "react-hot-toast";

export default function ProfilePage() {
  const dispatch = useAppDispatch();
  const { user } = useAuth();
  const [form, setForm] = useState({ name: user?.name || "", phone: user?.phone || "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await userAPI.updateProfile(form);
      dispatch(setUser(res.data.data));
      toast.success("Profile updated");
    } catch {
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card p-6">
      <h2 className="font-bold text-gray-800 text-lg mb-5">My Profile</h2>
      <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
        <div>
          <label className="label">Full Name</label>
          <input value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} className="input" />
        </div>
        <div>
          <label className="label">Email Address</label>
          <input value={user?.email} disabled className="input" />
        </div>
        <div>
          <label className="label">Phone Number</label>
          <input value={form.phone} onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))} className="input" placeholder="+92 300 0000000" />
        </div>
        <button type="submit" disabled={loading} className="btn-primary">
          {loading ? "Saving..." : "Save Changes"}
        </button>
      </form>
    </div>
  );
}