import { useEffect, useState } from "react";
import { useParams, Link, useLocation } from "react-router-dom";
import {
  CheckCircle,
  Package,
  MapPin,
  ArrowRight,
  MessageCircle,
  Upload,
  Copy,
  Clock,
  CreditCard,
  AlertCircle,
  X,
} from "lucide-react";
import { orderAPI } from "../../services/api.js";
import { formatPrice, formatDate } from "../../utils/index.js";
import Spinner from "../../components/ui/Spinner.jsx";

// ── Payment account details (update these with your real numbers) ─────────────
const PAYMENT_ACCOUNTS = {
  jazzcash: {
    label: "JazzCash",
    number: "0300-12320849",
    accountName: "Your Shop Name",
    color: "text-red-600",
    bg: "bg-red-50",
    border: "border-red-200",
  },
  easypaisa: {
    label: "Easypaisa",
    number: "0333-7654321",
    accountName: "Your Shop Name",
    color: "text-green-700",
    bg: "bg-green-50",
    border: "border-green-200",
  },
  bank_transfer: {
    label: "Bank Transfer (HBL / Meezan)",
    number: "1234-5678-9012-3456",
    accountName: "Your Shop Name",
    color: "text-blue-700",
    bg: "bg-blue-50",
    border: "border-blue-200",
  },
};

const WHATSAPP_NUMBER = "923001234567"; // ← replace with your WhatsApp number (no +, no dashes)

const ONLINE_METHODS = ["jazzcash", "easypaisa", "bank_transfer", "debit_card"];

// ── Helpers ───────────────────────────────────────────────────────────────────
function copyToClipboard(text, setCopied) {
  navigator.clipboard.writeText(text).then(() => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  });
}

function buildWhatsAppLink(order) {
  const msg = encodeURIComponent(
    `Hi! I have placed an order on your store.\n\nOrder Number: ${order.orderNumber}\nAmount: ${formatPrice(order.totalPrice)}\nPayment Method: ${order.paymentMethod?.toUpperCase()}\n\nPlease find the payment screenshot attached.`
  );
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
}

// ── Sub-components ─────────────────────────────────────────────────────────────
function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={() => copyToClipboard(text, setCopied)}
      className="ml-2 p-1 rounded hover:bg-gray-200 transition-colors"
      title="Copy"
    >
      {copied ? (
        <CheckCircle size={14} className="text-green-600" />
      ) : (
        <Copy size={14} className="text-gray-500" />
      )}
    </button>
  );
}

function PaymentInstructions({ order }) {
  const method = order.paymentMethod?.toLowerCase();
  const account = PAYMENT_ACCOUNTS[method];

  if (!account) return null; // COD — no instructions needed

  return (
    <div className={`rounded-xl border ${account.border} ${account.bg} p-5 mt-6`}>
      <h3 className={`font-semibold text-base mb-3 flex items-center gap-2 ${account.color}`}>
        <CreditCard size={18} />
        Payment Instructions — {account.label}
      </h3>

      <ol className="space-y-2 text-sm text-gray-700 list-decimal list-inside mb-4">
        <li>
          Send{" "}
          <span className="font-semibold text-gray-900">{formatPrice(order.totalPrice)}</span> to
          the number below.
        </li>
        <li>Take a screenshot of the transaction confirmation.</li>
        <li>Send the screenshot to us on WhatsApp along with your order number.</li>
        <li>Your order will be shipped once payment is verified (usually within 1–2 hours).</li>
      </ol>

      {/* Account details card */}
      <div className="bg-white rounded-lg p-4 border border-gray-200 space-y-2 text-sm">
        <div className="flex items-center justify-between">
          <span className="text-gray-500">Account Name</span>
          <div className="flex items-center font-medium text-gray-900">
            {account.accountName}
            <CopyButton text={account.accountName} />
          </div>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-gray-500">Number / Account</span>
          <div className="flex items-center font-medium text-gray-900">
            {account.number}
            <CopyButton text={account.number} />
          </div>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-gray-500">Amount to Send</span>
          <div className="flex items-center font-semibold text-green-700">
            {formatPrice(order.totalPrice)}
            <CopyButton text={order.totalPrice.toString()} />
          </div>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-gray-500">Reference / Note</span>
          <div className="flex items-center font-medium text-gray-900">
            {order.orderNumber}
            <CopyButton text={order.orderNumber} />
          </div>
        </div>
      </div>

      {/* WhatsApp CTA */}
      <a
        href={buildWhatsAppLink(order)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 flex items-center justify-center gap-2 w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-4 rounded-lg transition-colors text-sm"
      >
        <MessageCircle size={18} />
        Send Screenshot on WhatsApp
      </a>

      <p className="text-xs text-gray-500 mt-2 text-center">
        Tap the button above → WhatsApp will open with your order details pre-filled → attach
        your screenshot and send.
      </p>
    </div>
  );
}

function ScreenshotUploadSection({ orderId, onUploaded }) {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploaded, setUploaded] = useState(false);
  const [error, setError] = useState("");

  function handleFileChange(e) {
    const f = e.target.files[0];
    if (!f) return;
    if (!f.type.startsWith("image/")) {
      setError("Please select an image file.");
      return;
    }
    setError("");
    setFile(f);
    setPreview(URL.createObjectURL(f));
  }

  async function handleUpload() {
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      const formData = new FormData();
      formData.append("screenshot", file);
      await orderAPI.uploadScreenshot(orderId, formData);
      setUploaded(true);
      onUploaded?.();
    } catch (err) {
      setError(err?.response?.data?.message || "Upload failed. Please try again.");
    } finally {
      setUploading(false);
    }
  }

  if (uploaded) {
    return (
      <div className="flex items-center gap-2 text-green-700 bg-green-50 border border-green-200 rounded-lg p-4 text-sm mt-4">
        <CheckCircle size={18} />
        <span>Payment screenshot uploaded successfully! We'll verify and confirm your order.</span>
      </div>
    );
  }

  return (
    <div className="mt-4">
      <p className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-1">
        <Upload size={15} />
        Upload Payment Screenshot (optional — you can also send on WhatsApp)
      </p>

      {!preview ? (
        <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-green-400 hover:bg-green-50 transition-colors">
          <Upload size={24} className="text-gray-400 mb-1" />
          <span className="text-sm text-gray-500">Click to select screenshot</span>
          <input type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
        </label>
      ) : (
        <div className="relative inline-block">
          <img
            src={preview}
            alt="Payment screenshot preview"
            className="h-32 w-auto rounded-lg border border-gray-200 object-cover"
          />
          <button
            onClick={() => {
              setFile(null);
              setPreview(null);
            }}
            className="absolute -top-2 -right-2 bg-white border border-gray-300 rounded-full p-0.5 hover:bg-red-50"
          >
            <X size={14} className="text-gray-600" />
          </button>
        </div>
      )}

      {error && <p className="text-xs text-red-600 mt-1">{error}</p>}

      {file && !uploaded && (
        <button
          onClick={handleUpload}
          disabled={uploading}
          className="mt-3 flex items-center gap-2 bg-green-600 hover:bg-green-700 disabled:opacity-60 text-white text-sm font-medium py-2 px-5 rounded-lg transition-colors"
        >
          {uploading ? <Spinner size="sm" /> : <Upload size={15} />}
          {uploading ? "Uploading…" : "Upload Screenshot"}
        </button>
      )}
    </div>
  );
}

// ── Main page ─────────────────────────────────────────────────────────────────
export default function OrderSuccessPage() {
  const { id } = useParams();
  const location = useLocation();
  const [order, setOrder] = useState(location.state?.order || null);
  const [loading, setLoading] = useState(!order);
  const [error, setError] = useState("");

  useEffect(() => {
    if (order) return;
    (async () => {
      try {
        const res = await orderAPI.getMyById(id);
        setOrder(res.data.data);
      } catch {
        setError("Could not load order details.");
      } finally {
        setLoading(false);
      }
    })();
  }, [id, order]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spinner />
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 text-center px-4">
        <AlertCircle size={40} className="text-red-400" />
        <p className="text-gray-600">{error || "Order not found."}</p>
        <Link to="/" className="text-green-600 hover:underline text-sm">
          Go to Home
        </Link>
      </div>
    );
  }

  const isOnlinePayment = ONLINE_METHODS.includes(order.paymentMethod?.toLowerCase());
  const isCOD = order.paymentMethod?.toLowerCase() === "cod";

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-2xl mx-auto space-y-5">
        {/* ── Success banner ── */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
              <CheckCircle size={36} className="text-green-600" />
            </div>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-1">Order Placed!</h1>
          <p className="text-gray-500 text-sm mb-3">
            Thank you for your order. We've received it and will process it shortly.
          </p>
          <div className="inline-flex items-center gap-2 bg-gray-100 rounded-full px-4 py-1.5 text-sm font-mono font-semibold text-gray-700">
            <Package size={14} />
            {order.orderNumber}
          </div>
        </div>

        {/* ── Payment section (online methods only) ── */}
        {isOnlinePayment && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center gap-2 mb-1">
              <Clock size={18} className="text-orange-500" />
              <h2 className="font-semibold text-gray-900">Complete Your Payment</h2>
            </div>
            <p className="text-sm text-gray-500 mb-1">
              Your order is reserved but{" "}
              <span className="font-medium text-orange-600">pending payment confirmation</span>.
              Complete payment and send us the screenshot to get your order shipped.
            </p>

            <PaymentInstructions order={order} />
            <ScreenshotUploadSection orderId={order._id} />
          </div>
        )}

        {/* ── COD notice ── */}
        {isCOD && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
              <Package size={20} className="text-blue-600" />
            </div>
            <div>
              <p className="font-semibold text-gray-900 text-sm">Cash on Delivery</p>
              <p className="text-gray-500 text-sm mt-0.5">
                Pay <span className="font-medium text-gray-800">{formatPrice(order.totalPrice)}</span>{" "}
                when your order arrives at your doorstep.
              </p>
            </div>
          </div>
        )}

        {/* ── Order summary ── */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h2 className="font-semibold text-gray-900 mb-4">Order Summary</h2>

          <ul className="divide-y divide-gray-100">
            {order.items?.map((item) => (
              <li key={item._id} className="py-3 flex items-center gap-3">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-12 h-12 rounded-lg object-cover border border-gray-100"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-800 truncate">{item.name}</p>
                  <p className="text-xs text-gray-500">
                    {item.unit} × {item.quantity}
                  </p>
                </div>
                <p className="text-sm font-semibold text-gray-900 shrink-0">
                  {formatPrice(item.price * item.quantity)}
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-4 border-t border-gray-100 pt-4 space-y-2 text-sm">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>{formatPrice(order.itemsPrice)}</span>
            </div>
            {order.discountAmount > 0 && (
              <div className="flex justify-between text-green-600">
                <span>Discount</span>
                <span>- {formatPrice(order.discountAmount)}</span>
              </div>
            )}
            <div className="flex justify-between text-gray-600">
              <span>Shipping</span>
              <span>{order.shippingPrice === 0 ? "Free" : formatPrice(order.shippingPrice)}</span>
            </div>
            <div className="flex justify-between font-semibold text-gray-900 text-base pt-2 border-t border-gray-100">
              <span>Total</span>
              <span>{formatPrice(order.totalPrice)}</span>
            </div>
          </div>
        </div>

        {/* ── Delivery address ── */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex items-start gap-3">
          <MapPin size={20} className="text-green-600 mt-0.5 shrink-0" />
          <div>
            <p className="font-semibold text-gray-900 text-sm mb-0.5">Delivery Address</p>
            <p className="text-sm text-gray-600">
              {order.shippingAddress?.street}, {order.shippingAddress?.city},{" "}
              {order.shippingAddress?.province}
              {order.shippingAddress?.postalCode ? ` ${order.shippingAddress.postalCode}` : ""}
            </p>
          </div>
        </div>

        {/* ── Actions ── */}
        <div className="flex flex-col sm:flex-row gap-3">
          <Link
            to={`/orders/${order._id}`}
            className="flex-1 flex items-center justify-center gap-2 border border-gray-300 hover:border-green-500 hover:text-green-700 text-gray-700 font-medium py-3 rounded-xl transition-colors text-sm"
          >
            <Package size={16} />
            Track Order
          </Link>
          <Link
            to="/"
            className="flex-1 flex items-center justify-center gap-2 bg-orange-600 hover:bg-orange-700 text-white font-medium py-3 rounded-xl transition-colors text-sm"
          >
            Continue Shopping
            <ArrowRight size={16} />
          </Link>
        </div>

        <p className="text-center text-xs text-gray-400 pb-4">
          Placed on {formatDate(order.createdAt)}
        </p>
      </div>
    </div>
  );
}