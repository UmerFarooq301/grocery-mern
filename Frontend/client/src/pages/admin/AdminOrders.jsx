import { useEffect, useState, useCallback } from "react";
import { orderAPI } from "../../services/api.js";
import { formatPrice, formatDate } from "../../utils/index.js";
import { ORDER_STATUS_LABELS } from "../../constants/index.js";
import Spinner from "../../components/ui/Spinner.jsx";
import Pagination from "../../components/ui/Pagination.jsx";
import {
  Eye, CheckCircle, X, Search, RefreshCw, Package, Clock,
  Image as ImageIcon, MessageCircle, Download, AlertCircle,
} from "lucide-react";
import toast from "react-hot-toast";

const WHATSAPP_NUMBER = "923001234567";

const STATUS_STYLES = {
  pending:    { bg: "bg-yellow-100", text: "text-yellow-800", dot: "bg-yellow-400" },
  confirmed:  { bg: "bg-blue-100",   text: "text-blue-800",   dot: "bg-blue-400"   },
  processing: { bg: "bg-purple-100", text: "text-purple-800", dot: "bg-purple-400" },
  shipped:    { bg: "bg-indigo-100", text: "text-indigo-800", dot: "bg-indigo-400" },
  delivered:  { bg: "bg-green-100",  text: "text-green-800",  dot: "bg-green-500"  },
  cancelled:  { bg: "bg-red-100",    text: "text-red-800",    dot: "bg-red-400"    },
};

const PAYMENT_STATUS_STYLES = {
  pending:             { bg: "bg-orange-100", text: "text-orange-700" },
  screenshot_uploaded: { bg: "bg-blue-100",   text: "text-blue-700"   },
  paid:                { bg: "bg-green-100",  text: "text-green-700"  },
  failed:              { bg: "bg-red-100",    text: "text-red-700"    },
  refunded:            { bg: "bg-gray-100",   text: "text-gray-700"   },
};

const ONLINE_METHODS = ["jazzcash", "easypaisa", "bank_transfer", "debit_card"];
const ALL_ORDER_STATUSES = ["pending", "confirmed", "processing", "shipped", "delivered", "cancelled"];

function StatusBadge({ status }) {
  const s = STATUS_STYLES[status] || { bg: "bg-gray-100", text: "text-gray-700", dot: "bg-gray-400" };
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${s.bg} ${s.text}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${s.dot}`} />
      {ORDER_STATUS_LABELS?.[status] ?? status}
    </span>
  );
}

function PaymentBadge({ status }) {
  const s = PAYMENT_STATUS_STYLES[status] || { bg: "bg-gray-100", text: "text-gray-700" };
  const label = status === "screenshot_uploaded" ? "Screenshot Uploaded" : status;
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium capitalize ${s.bg} ${s.text}`}>
      {label}
    </span>
  );
}

function ScreenshotModal({ src, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4" onClick={onClose}>
      <div className="relative bg-white rounded-2xl overflow-hidden max-w-lg w-full shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between p-4 border-b">
          <h3 className="font-semibold text-gray-900">Payment Screenshot</h3>
          <div className="flex items-center gap-2">
            <a href={src} download target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-xs text-blue-600 hover:underline">
              <Download size={14} /> Download
            </a>
            <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-full"><X size={18} /></button>
          </div>
        </div>
        <div className="p-4">
          <img src={src} alt="Payment screenshot" className="w-full rounded-lg object-contain max-h-[70vh]" />
        </div>
      </div>
    </div>
  );
}

function OrderDetailModal({ orderId, onClose, onStatusUpdated }) {
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [verifyingPayment, setVerifyingPayment] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState("");
  const [note, setNote] = useState("");
  const [screenshotSrc, setScreenshotSrc] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const res = await orderAPI.getById(orderId);
        const o = res.data.data;
        setOrder(o);
        setSelectedStatus(o.orderStatus);
      } catch {
        setError("Failed to load order.");
      } finally {
        setLoading(false);
      }
    })();
  }, [orderId]);

  async function handleStatusUpdate() {
    setUpdatingStatus(true);
    setError("");
    try {
      await orderAPI.updateStatus(orderId, { orderStatus: selectedStatus, note });
      toast.success("Order status updated");
      onStatusUpdated?.();
      onClose();
    } catch {
      setError("Failed to update status.");
    } finally {
      setUpdatingStatus(false);
    }
  }

  async function handleVerifyPayment() {
    setVerifyingPayment(true);
    try {
      await orderAPI.verifyPayment(orderId);
      toast.success("Payment verified");
      const res = await orderAPI.getById(orderId);
      setOrder(res.data.data);
      onStatusUpdated?.();
    } catch {
      setError("Failed to verify payment.");
    } finally {
      setVerifyingPayment(false);
    }
  }

  const isOnline = ONLINE_METHODS.includes(order?.paymentMethod?.toLowerCase());
  const screenshotUrl = order?.paymentScreenshot?.url;
  const paymentPending = order?.paymentStatus === "pending" || order?.paymentStatus === "screenshot_uploaded";

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between p-5 border-b sticky top-0 bg-white z-10">
          <div>
            <h2 className="font-bold text-gray-900 text-lg">Order Details</h2>
            {order && <p className="text-xs text-gray-500 font-mono">{order.orderNumber}</p>}
          </div>
          <button onClick={onClose} className="p-1.5 hover:bg-gray-100 rounded-full"><X size={20} /></button>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-48"><Spinner /></div>
        ) : error && !order ? (
          <div className="p-6 text-center text-red-500">{error}</div>
        ) : (
          <div className="p-5 space-y-5">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="bg-gray-50 rounded-xl p-4 space-y-1.5">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Customer</p>
                <p className="font-medium text-gray-900">{order.user?.name || "—"}</p>
                <p className="text-gray-500">{order.user?.email || "—"}</p>
                <p className="text-gray-500">{order.user?.phone || "—"}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-4 space-y-1.5">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Payment</p>
                <p className="font-medium text-gray-900 capitalize">{order.paymentMethod}</p>
                <PaymentBadge status={order.paymentStatus} />
                <p className="font-bold text-green-700 text-base">{formatPrice(order.totalPrice)}</p>
              </div>
            </div>

            <div className="text-sm bg-gray-50 rounded-xl p-4">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">Delivery Address</p>
              <p className="text-gray-700">
                {order.shippingAddress?.street}, {order.shippingAddress?.city}, {order.shippingAddress?.province}
              </p>
            </div>

            {isOnline && (
              <div className="border border-gray-200 rounded-xl p-4">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">Payment Screenshot</p>
                {screenshotUrl ? (
                  <div className="flex items-start gap-4">
                    <button onClick={() => setScreenshotSrc(screenshotUrl)} className="relative group">
                      <img src={screenshotUrl} alt="Payment" className="w-24 h-24 object-cover rounded-lg border border-gray-200 group-hover:opacity-80 transition" />
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                        <Eye size={20} className="text-white drop-shadow" />
                      </div>
                    </button>
                    <div className="flex-1 space-y-2">
                      {order.paymentStatus !== "paid" ? (
                        <>
                          <p className="text-sm text-orange-600 font-medium">Screenshot received — awaiting verification</p>
                          <button
                            onClick={handleVerifyPayment}
                            disabled={verifyingPayment}
                            className="flex items-center gap-2 bg-green-600 hover:bg-green-700 disabled:opacity-60 text-white text-sm font-medium py-2 px-4 rounded-lg transition-colors"
                          >
                            {verifyingPayment ? <Spinner size="sm" /> : <CheckCircle size={15} />}
                            Mark as Paid
                          </button>
                        </>
                      ) : (
                        <div className="flex items-center gap-1.5 text-green-700 text-sm font-medium">
                          <CheckCircle size={16} /> Payment verified
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-3 text-sm">
                    <div className="w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center">
                      <ImageIcon size={20} className="text-gray-400" />
                    </div>
                    <div>
                      <p className="text-gray-500">No screenshot uploaded yet.</p>
                      {paymentPending && (
                        <a
                          href={`https://wa.me/${WHATSAPP_NUMBER}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-green-600 hover:underline text-xs mt-0.5"
                        >
                          <MessageCircle size={13} /> Remind customer on WhatsApp
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}

            <div>
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">Items</p>
              <ul className="divide-y divide-gray-100">
                {order.items?.map((item) => (
                  <li key={item._id} className="py-2.5 flex items-center gap-3 text-sm">
                    <img src={item.image} alt={item.name} className="w-10 h-10 rounded-lg object-cover border border-gray-100" />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-gray-800 truncate">{item.name}</p>
                      <p className="text-gray-400 text-xs">{item.unit} × {item.quantity}</p>
                    </div>
                    <p className="font-semibold text-gray-800 shrink-0">{formatPrice(item.price * item.quantity)}</p>
                  </li>
                ))}
              </ul>
              <div className="mt-3 pt-3 border-t border-gray-100 space-y-1 text-sm text-gray-600">
                <div className="flex justify-between"><span>Subtotal</span><span>{formatPrice(order.itemsPrice)}</span></div>
                <div className="flex justify-between"><span>Shipping</span><span>{order.shippingPrice === 0 ? "Free" : formatPrice(order.shippingPrice)}</span></div>
                <div className="flex justify-between font-bold text-gray-900 text-base pt-1 border-t border-gray-100">
                  <span>Total</span><span>{formatPrice(order.totalPrice)}</span>
                </div>
              </div>
            </div>

            {order.statusHistory?.length > 0 && (
              <div>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">Status History</p>
                <ul className="space-y-2">
                  {order.statusHistory.map((h, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                      <Clock size={13} className="mt-0.5 shrink-0 text-gray-400" />
                      <div>
                        <span className="font-medium text-gray-800 capitalize">{h.status}</span>
                        {h.note && <span className="text-gray-400"> — {h.note}</span>}
                        <p className="text-xs text-gray-400">{formatDate(h.changedAt)}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {order.orderStatus !== "cancelled" && order.orderStatus !== "delivered" && (
              <div className="border-t border-gray-100 pt-4">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">Update Order Status</p>
                <div className="space-y-3">
                  <select
                    value={selectedStatus}
                    onChange={(e) => setSelectedStatus(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                  >
                    {ALL_ORDER_STATUSES.map((s) => (
                      <option key={s} value={s}>{ORDER_STATUS_LABELS?.[s] ?? s}</option>
                    ))}
                  </select>
                  <input
                    type="text"
                    placeholder="Optional note (e.g. dispatched via TCS)"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                  {error && <p className="text-xs text-red-600 flex items-center gap-1"><AlertCircle size={13} /> {error}</p>}
                  <button
                    onClick={handleStatusUpdate}
                    disabled={updatingStatus || selectedStatus === order.orderStatus}
                    className="w-full flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium py-2.5 rounded-lg text-sm transition-colors"
                  >
                    {updatingStatus ? <Spinner size="sm" /> : <CheckCircle size={15} />}
                    Update Status
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {screenshotSrc && <ScreenshotModal src={screenshotSrc} onClose={() => setScreenshotSrc(null)} />}
    </div>
  );
}

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState(null);
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [paymentFilter, setPaymentFilter] = useState("");
  const [selectedOrderId, setSelectedOrderId] = useState(null);

  // ── Debounce: wait 400ms after user stops typing before fetching ──
  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchQuery(searchInput);
      setPage(1);
    }, 400);
    return () => clearTimeout(timer);
  }, [searchInput]);

  // ── Fetch orders — includes searchQuery in backend params ──
  const fetchOrders = useCallback(async () => {
    setLoading(true);
    try {
      const params = { page, limit: 15 };
      if (searchQuery.trim()) params.search = searchQuery.trim();
      if (statusFilter) params.status = statusFilter;
      if (paymentFilter) params.paymentStatus = paymentFilter;
      const res = await orderAPI.getAll(params);
      const d = res.data.data;
      setOrders(d.orders || []);
      setPagination(d.pagination || null);
    } catch {
      setOrders([]);
    } finally {
      setLoading(false);
    }
  }, [page, searchQuery, statusFilter, paymentFilter]);

  useEffect(() => { fetchOrders(); }, [fetchOrders]);

  const pendingScreenshots = orders.filter(
    (o) => ONLINE_METHODS.includes(o.paymentMethod?.toLowerCase()) &&
      o.paymentStatus === "screenshot_uploaded"
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-gray-800">Orders</h1>
          {pagination && <p className="text-sm text-gray-500">{pagination.total} total orders</p>}
        </div>
        <button
          onClick={fetchOrders}
          className="flex items-center gap-2 border border-gray-300 hover:border-primary-400 text-gray-700 hover:text-primary-600 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
        >
          <RefreshCw size={15} /> Refresh
        </button>
      </div>

      {pendingScreenshots.length > 0 && (
        <div className="flex items-center gap-3 bg-orange-50 border border-orange-200 rounded-xl p-4 text-sm">
          <AlertCircle size={18} className="text-orange-500 shrink-0" />
          <p className="text-orange-800">
            <span className="font-semibold">{pendingScreenshots.length}</span> order
            {pendingScreenshots.length > 1 ? "s have" : " has"} a payment screenshot waiting for verification.
          </p>
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-3">
  <div className="relative flex-1">
    <Search
      size={15}
      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
    />

    <input
      type="text"
      placeholder="Search by order number or customer..."
      value={searchInput}
      onChange={(e) => setSearchInput(e.target.value)}
      className="w-full pl-9 pr-3 py-2.5 border border-gray-300 rounded-lg bg-white text-gray-800 placeholder:text-gray-400"
    />
  </div>
         <select
    value={statusFilter}
    onChange={(e) => {
      setStatusFilter(e.target.value);
      setPage(1);
    }}
    className="input text-sm py-2.5 sm:w-48"
  >
          <option value="">All Statuses</option>
          {ALL_ORDER_STATUSES.map((s) => (
            <option key={s} value={s}>{ORDER_STATUS_LABELS?.[s] ?? s}</option>
          ))}
        </select>
         <select
    value={paymentFilter}
    onChange={(e) => {
      setPaymentFilter(e.target.value);
      setPage(1);
    }}
    className="input text-sm py-2.5 sm:w-52"
  >
          <option value="">All Payments</option>
          <option value="pending">Pending</option>
          <option value="screenshot_uploaded">Screenshot Uploaded</option>
          <option value="paid">Paid</option>
          <option value="refunded">Refunded</option>
        </select>
      </div>

      {loading ? (
        <div className="flex justify-center py-16"><Spinner size="lg" /></div>
      ) : orders.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center text-gray-400">
          <Package size={40} className="mb-3 opacity-40" />
          <p className="font-medium">{searchQuery ? "No orders match your search" : "No orders found"}</p>
        </div>
      ) : (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  {["Order #", "Customer", "Date", "Total", "Payment", "Status", "Screenshot", ""].map((h) => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {orders.map((order) => {
                  const isOnline = ONLINE_METHODS.includes(order.paymentMethod?.toLowerCase());
                  const hasScreenshot = !!order.paymentScreenshot?.url;
                  const needsVerify = isOnline && order.paymentStatus === "screenshot_uploaded";

                  return (
                    <tr key={order._id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3 font-mono font-semibold text-gray-800 text-xs">{order.orderNumber}</td>
                      <td className="px-4 py-3">
                        <p className="font-medium text-gray-800">{order.user?.name || "—"}</p>
                        <p className="text-xs text-gray-400">{order.user?.email || ""}</p>
                      </td>
                      <td className="px-4 py-3 text-gray-500 text-xs whitespace-nowrap">{formatDate(order.createdAt)}</td>
                      <td className="px-4 py-3 font-semibold text-gray-900">{formatPrice(order.totalPrice)}</td>
                      <td className="px-4 py-3">
                        <p className="text-xs text-gray-500 capitalize mb-1">{order.paymentMethod}</p>
                        <PaymentBadge status={order.paymentStatus} />
                      </td>
                      <td className="px-4 py-3"><StatusBadge status={order.orderStatus} /></td>
                      <td className="px-4 py-3">
                        {isOnline ? (
                          hasScreenshot ? (
                            <div className="flex items-center gap-1.5">
                              <span className={`w-2 h-2 rounded-full ${needsVerify ? "bg-orange-400" : "bg-green-400"}`} />
                              <span className={`text-xs font-medium ${needsVerify ? "text-orange-600" : "text-green-600"}`}>
                                {needsVerify ? "Verify" : "Verified"}
                              </span>
                            </div>
                          ) : (
                            <span className="text-xs text-gray-400">Awaiting</span>
                          )
                        ) : (
                          <span className="text-xs text-gray-300">—</span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <button
                          onClick={() => setSelectedOrderId(order._id)}
                          className="flex items-center gap-1.5 text-xs text-primary-600 hover:text-primary-800 font-medium hover:underline"
                        >
                          <Eye size={14} /> View
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {pagination && (
            <div className="p-4 border-t border-gray-100">
              <Pagination pagination={pagination} onPageChange={(p) => setPage(p)} />
            </div>
          )}
        </div>
      )}

      {selectedOrderId && (
        <OrderDetailModal
          orderId={selectedOrderId}
          onClose={() => setSelectedOrderId(null)}
          onStatusUpdated={fetchOrders}
        />
      )}
    </div>
  );
}