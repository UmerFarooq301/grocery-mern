import { useEffect, useState } from "react";
import { ShoppingBag, Users, Package, TrendingUp } from "lucide-react";
import { orderAPI, userAPI, productAPI } from "../../services/api.js";
import { formatPrice } from "../../utils/index.js";
import Spinner from "../../components/ui/Spinner.jsx";

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      orderAPI.getStats(),
      userAPI.getAll({ limit: 1 }),
      productAPI.getAll({ limit: 1 }),
    ])
      .then(([orderRes, userRes, productRes]) => {
        setStats({
          orders: orderRes.data.data,
          totalUsers: userRes.data.data.pagination?.total || 0,
          totalProducts: productRes.data.data.pagination?.total || 0,
        });
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="flex justify-center py-20"><Spinner size="lg" /></div>;

  const revenue = stats?.orders?.revenue || {};
  const byStatus = stats?.orders?.byStatus || [];

  const STAT_CARDS = [
    { label: "Total Revenue", value: formatPrice(revenue.totalRevenue || 0), icon: TrendingUp, color: "text-green-500 bg-green-50" },
    { label: "Total Orders", value: revenue.totalOrders || 0, icon: ShoppingBag, color: "text-primary-500 bg-primary-50" },
    { label: "Total Products", value: stats?.totalProducts || 0, icon: Package, color: "text-blue-500 bg-blue-50" },
    { label: "Total Users", value: stats?.totalUsers || 0, icon: Users, color: "text-purple-500 bg-purple-50" },
  ];

  return (
    <div>
      <h1 className="text-xl font-bold text-gray-800 mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        {STAT_CARDS.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="card p-5 flex items-center gap-4">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
              <Icon size={22} />
            </div>
            <div>
              <p className="text-2xl font-extrabold text-gray-800">{value}</p>
              <p className="text-sm text-gray-400">{label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="card p-5">
        <h2 className="font-bold text-gray-700 mb-4">Orders by Status</h2>
        <div className="space-y-2.5">
          {byStatus.map(({ _id, count }) => (
            <div key={_id} className="flex items-center justify-between text-sm">
              <span className="capitalize text-gray-600">{_id}</span>
              <span className="font-semibold text-gray-800 bg-gray-100 px-2.5 py-0.5 rounded-full">{count}</span>
            </div>
          ))}
          {byStatus.length === 0 && <p className="text-gray-400 text-sm">No orders yet</p>}
        </div>
      </div>
    </div>
  );
}