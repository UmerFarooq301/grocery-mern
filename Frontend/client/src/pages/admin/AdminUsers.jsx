import { useEffect, useState } from "react";
import { userAPI } from "../../services/api.js";
import { formatDate } from "../../utils/index.js";
import Spinner from "../../components/ui/Spinner.jsx";
import Pagination from "../../components/ui/Pagination.jsx";
import toast from "react-hot-toast";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [togglingId, setTogglingId] = useState(null);

  const fetchUsers = () => {
    setLoading(true);
    userAPI.getAll({ page, search })
      .then((res) => {
        setUsers(res.data.data.users);
        setPagination(res.data.data.pagination);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchUsers(); }, [page, search]);

  const handleToggle = async (userId, currentStatus) => {
    setTogglingId(userId);
    try {
      await userAPI.toggleStatus(userId);
      toast.success(currentStatus ? "User deactivated" : "User activated");
      fetchUsers();
    } catch {
    } finally {
      setTogglingId(null);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-bold text-gray-800">Users</h1>
        <input
          type="text"
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          className="input text-sm py-2 w-60"
        />
      </div>

      {loading ? (
        <div className="flex justify-center py-16"><Spinner size="lg" /></div>
      ) : (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  {["Name", "Email", "Role", "Status", "Joined", "Action"].map((h) => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {users.map((user) => (
                  <tr key={user._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 font-medium text-gray-800">{user.name}</td>
                    <td className="px-4 py-3 text-gray-500">{user.email}</td>
                    <td className="px-4 py-3">
                      <span className={`badge ${user.role === "admin" ? "badge-primary" : "badge-gray"}`}>{user.role}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`badge ${user.isActive ? "badge-success" : "badge-danger"}`}>
                        {user.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-gray-400">{formatDate(user.createdAt)}</td>
                    <td className="px-4 py-3">
                      {user.role !== "admin" && (
                        <button
                          onClick={() => handleToggle(user._id, user.isActive)}
                          disabled={togglingId === user._id}
                          className={`text-xs font-medium px-3 py-1.5 rounded-lg transition-colors ${
                            user.isActive
                              ? "bg-red-50 text-red-500 hover:bg-red-100"
                              : "bg-green-50 text-green-500 hover:bg-green-100"
                          }`}
                        >
                          {user.isActive ? "Deactivate" : "Activate"}
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
                {users.length === 0 && (
                  <tr><td colSpan={6} className="px-4 py-12 text-center text-gray-400">No users found</td></tr>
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