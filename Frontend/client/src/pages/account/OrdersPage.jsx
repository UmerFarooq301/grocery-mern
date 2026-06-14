import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Package } from "lucide-react";
import { orderAPI } from "../../services/api.js";
import { formatPrice, formatDate } from "../../utils/index.js";
import { ORDER_STATUS_LABELS, ORDER_STATUS_COLORS } from "../../constants/index.js";
import Spinner from "../../components/ui/Spinner.jsx";
import Pagination from "../../components/ui/Pagination.jsx";

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);

  useEffect(() => {
    setLoading(true);
    orderAPI.getMy({ page })
      .then((res) => {
        setOrders(res.data.data.orders);
        setPagination(res.data.data.pagination);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [page]);

  if (loading) return <div className="flex justify-center py-16"><Spinner size="lg" /></div>;

  return (
    <div className="card p-6">
      <h2 className="font-bold text-gray-800 text-lg mb-5">My Orders</h2>

      {orders.length === 0 ? (
        <div className="text-center py-12">
          <Package size={40} className="text-gray-200 mx-auto mb-3" />
          <p className="text-gray-400">No orders yet</p>
          <Link to="/shop" className="link text-sm mt-2 inline-block">Start Shopping</Link>
        </div>
      ) : (
        <div className="space-y-3">
          {orders.map((order) => {
            const statusLabel = ORDER_STATUS_LABELS[order.orderStatus] ?? order.orderStatus;
            const statusColor = ORDER_STATUS_COLORS[order.orderStatus] ?? "gray";
            return (
              <div key={order._id} className="border border-gray-100 rounded-xl p-4 hover:border-gray-200 transition-colors">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <p className="font-semibold text-gray-800 text-sm">{order.orderNumber}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{formatDate(order.createdAt)}</p>
                  </div>
                  <span className={`badge badge-${statusColor}`}>{statusLabel}</span>
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-500">{order.items.length} item{order.items.length !== 1 ? "s" : ""}</p>
                  <p className="font-bold text-primary-500">{formatPrice(order.totalPrice)}</p>
                </div>
              </div>
            );
          })}
          <Pagination pagination={pagination} onPageChange={setPage} />
        </div>
      )}
    </div>
  );
}