import { useState } from "react";
import { Lock } from "lucide-react";
import { userAPI } from "../../services/api.js";
import toast from "react-hot-toast";

export default function ChangePasswordPage() {
  const [form, setForm] = useState({ currentPassword: "", newPassword: "", confirmPassword: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (form.newPassword !== form.confirmPassword) {
      setError("New passwords do not match");
      return;
    }
    setLoading(true);
    try {
      await userAPI.changePassword({ currentPassword: form.currentPassword, newPassword: form.newPassword });
      toast.success("Password changed successfully");
      setForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
    } catch {
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card p-6 max-w-md">
      <h2 className="font-bold text-gray-800 text-lg mb-5 flex items-center gap-2">
        <Lock size={18} className="text-primary-500" /> Change Password
      </h2>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-lg px-4 py-3 mb-4">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="label">Current Password</label>
          <input type="password" required value={form.currentPassword} onChange={(e) => setForm((p) => ({ ...p, currentPassword: e.target.value }))} className="input" placeholder="••••••••" />
        </div>
        <div>
          <label className="label">New Password</label>
          <input type="password" required minLength={8} value={form.newPassword} onChange={(e) => setForm((p) => ({ ...p, newPassword: e.target.value }))} className="input" placeholder="Min. 8 chars, uppercase & number" />
        </div>
        <div>
          <label className="label">Confirm New Password</label>
          <input type="password" required value={form.confirmPassword} onChange={(e) => setForm((p) => ({ ...p, confirmPassword: e.target.value }))} className="input" placeholder="Repeat new password" />
        </div>
        <button type="submit" disabled={loading} className="btn-primary">
          {loading ? "Updating..." : "Update Password"}
        </button>
      </form>
    </div>
  );
}