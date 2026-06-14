import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MapPin, CreditCard, CheckCircle, Smartphone, Building2, Info } from "lucide-react";
import { useAppDispatch, useCart, useAuth } from "../../hooks/index.js";
import { clearCart } from "../../features/cart/cartSlice.js";
import { orderAPI } from "../../services/api.js";
import { formatPrice } from "../../utils/index.js";
import { PAYMENT_METHOD_LABELS } from "../../constants/index.js";

const SHIPPING_THRESHOLD = 2000;
const SHIPPING_CHARGE = 150;

const PROVINCES = ["Punjab", "Sindh", "KPK", "Balochistan", "Gilgit-Baltistan", "AJK"];

const PAYMENT_ACCOUNTS = {
  easypaisa: {
    icon: <Smartphone size={18} className="text-green-500" />,
    label: "Easypaisa",
    color: "green",
    accounts: [
      { label: "Account Name", value: "FreshMart Store" },
      { label: "Mobile Number", value: "0300-12320849" },
    ],
    instruction: "Send the exact order amount to the number above and upload your payment screenshot on the next page.",
  },
  jazzcash: {
    icon: <Smartphone size={18} className="text-red-500" />,
    label: "JazzCash",
    color: "red",
    accounts: [
      { label: "Account Name", value: "FreshMart Store" },
      { label: "Mobile Number", value: "0311-1234567" },
    ],
    instruction: "Send the exact order amount to the number above and upload your payment screenshot on the next page.",
  },
  bank_transfer: {
    icon: <Building2 size={18} className="text-blue-500" />,
    label: "Bank Transfer",
    color: "blue",
    accounts: [
      { label: "Bank", value: "Meezan Bank" },
      { label: "Account Title", value: "FreshMart Pvt Ltd" },
      { label: "Account Number", value: "0123456789012345" },
      { label: "IBAN", value: "PK00MEZN0001234567890123" },
    ],
    instruction: "Transfer the exact order amount to the account above. Upload your transaction receipt on the next page.",
  },
  debit_card: {
    icon: <CreditCard size={18} className="text-purple-500" />,
    label: "Debit / Credit Card",
    color: "purple",
    accounts: [
      { label: "Account Name", value: "FreshMart Store" },
      { label: "Mobile Number", value: "0300-1234567" },
    ],
    instruction: "Use Easypaisa or JazzCash app to pay via card, then upload your screenshot on the next page.",
  },
};

const colorMap = {
  green: "bg-green-50 border-green-200",
  red: "bg-red-50 border-red-200",
  blue: "bg-blue-50 border-blue-200",
  purple: "bg-purple-50 border-purple-200",
};

export default function CheckoutPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { items, totalPrice } = useCart();
  const { user } = useAuth();

  const defaultAddress = user?.addresses?.find((a) => a.isDefault) || user?.addresses?.[0];

  const [form, setForm] = useState({
    label: defaultAddress?.label || "Home",
    street: defaultAddress?.street || "",
    city: defaultAddress?.city || "",
    province: defaultAddress?.province || "Punjab",
    postalCode: defaultAddress?.postalCode || "",
  });
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const shippingPrice = totalPrice >= SHIPPING_THRESHOLD ? 0 : SHIPPING_CHARGE;
  const orderTotal = totalPrice + shippingPrice;
  const isOnlinePayment = paymentMethod !== "cod";
  const paymentInfo = PAYMENT_ACCOUNTS[paymentMethod];

  const validateForm = () => {
    const errs = {};
    if (!form.street.trim()) errs.street = "Street address is required";
    if (!form.city.trim()) errs.city = "City is required";
    if (!form.province) errs.province = "Province is required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (key, value) => {
    setForm((p) => ({ ...p, [key]: value }));
    if (errors[key]) setErrors((p) => ({ ...p, [key]: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setLoading(true);
    try {
      const res = await orderAPI.place({ shippingAddress: form, paymentMethod, notes });
      dispatch(clearCart());
      navigate(`/order-success/${res.data.data._id}`);
    } catch {
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-wrapper">
      <div className="container-pad py-8">
        <h1 className="section-title mb-6 flex items-center gap-2">
          <CheckCircle size={22} className="text-primary-500" /> Checkout
        </h1>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-5">
              <div className="card p-5">
                <h2 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <MapPin size={17} className="text-primary-500" /> Delivery Address
                </h2>

                {user?.addresses?.length > 0 && (
                  <div className="mb-4 space-y-2">
                    {user.addresses.map((addr) => (
                      <label
                        key={addr._id}
                        className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-colors ${
                          form.street === addr.street && form.city === addr.city
                            ? "border-primary-400 bg-primary-50"
                            : "border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        <input
                          type="radio"
                          name="savedAddress"
                          className="mt-0.5 accent-primary-500"
                          onChange={() =>
                            setForm({
                              label: addr.label,
                              street: addr.street,
                              city: addr.city,
                              province: addr.province,
                              postalCode: addr.postalCode || "",
                            })
                          }
                          checked={form.street === addr.street && form.city === addr.city}
                        />
                        <div>
                          <p className="text-sm font-semibold text-gray-700">{addr.label}</p>
                          <p className="text-xs text-gray-500">
                            {addr.street}, {addr.city}, {addr.province}
                          </p>
                        </div>
                      </label>
                    ))}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="label">Street Address</label>
                    <input
                      value={form.street}
                      onChange={(e) => handleChange("street", e.target.value)}
                      className={`input ${errors.street ? "input-error" : ""}`}
                      placeholder="House #, Street, Area"
                    />
                    {errors.street && <p className="error-text">{errors.street}</p>}
                  </div>
                  <div>
                    <label className="label">City</label>
                    <input
                      value={form.city}
                      onChange={(e) => handleChange("city", e.target.value)}
                      className={`input ${errors.city ? "input-error" : ""}`}
                      placeholder="e.g. Lahore"
                    />
                    {errors.city && <p className="error-text">{errors.city}</p>}
                  </div>
                  <div>
                    <label className="label">Province</label>
                    <select
                      value={form.province}
                      onChange={(e) => handleChange("province", e.target.value)}
                      className="input"
                    >
                      {PROVINCES.map((p) => <option key={p}>{p}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="label">
                      Postal Code <span className="text-gray-400">(Optional)</span>
                    </label>
                    <input
                      value={form.postalCode}
                      onChange={(e) => handleChange("postalCode", e.target.value)}
                      className="input"
                      placeholder="e.g. 05459"
                    />
                  </div>
                </div>
              </div>

              <div className="card p-5">
                <h2 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <CreditCard size={17} className="text-primary-500" /> Payment Method
                </h2>
                <div className="grid grid-cols-1 xs:grid-cols-2 gap-2.5">
                  {Object.entries(PAYMENT_METHOD_LABELS).map(([value, label]) => (
                    <label
                      key={value}
                      className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${
                        paymentMethod === value
                          ? "border-primary-400 bg-primary-50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value={value}
                        checked={paymentMethod === value}
                        onChange={() => setPaymentMethod(value)}
                        className="accent-primary-500"
                      />
                      <span className="text-sm font-medium text-gray-700">{label}</span>
                    </label>
                  ))}
                </div>

                {isOnlinePayment && paymentInfo && (
                  <div className={`mt-4 rounded-xl border p-4 ${colorMap[paymentInfo.color]}`}>
                    <div className="flex items-center gap-2 mb-3">
                      {paymentInfo.icon}
                      <span className="font-semibold text-gray-800 text-sm">
                        {paymentInfo.label} Payment Details
                      </span>
                    </div>
                    <div className="space-y-2 mb-3">
                      {paymentInfo.accounts.map((acc) => (
                        <div key={acc.label} className="flex items-center justify-between">
                          <span className="text-xs text-gray-500">{acc.label}</span>
                          <span className="text-sm font-semibold text-gray-800 select-all">
                            {acc.value}
                          </span>
                        </div>
                      ))}
                      <div className="flex items-center justify-between pt-1 border-t border-gray-200">
                        <span className="text-xs text-gray-500">Amount to Send</span>
                        <span className="text-sm font-bold text-primary-600">
                          {formatPrice(orderTotal)}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-start gap-2 bg-white/60 rounded-lg p-2.5">
                      <Info size={14} className="text-gray-400 mt-0.5 flex-shrink-0" />
                      <p className="text-xs text-gray-600">{paymentInfo.instruction}</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="card p-5">
                <label className="label">
                  Order Notes <span className="text-gray-400">(Optional)</span>
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={2}
                  placeholder="Any special instructions for delivery..."
                  className="input resize-none"
                  maxLength={300}
                />
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="card p-5 sticky top-24">
                <h2 className="font-bold text-gray-800 mb-4">Order Summary</h2>
                <div className="space-y-2.5 mb-4 max-h-48 overflow-y-auto">
                  {items.map((item) => (
                    <div key={item._id} className="flex justify-between items-center text-sm">
                      <span className="text-gray-600 truncate mr-2">
                        {item.product?.name} × {item.quantity}
                      </span>
                      <span className="font-medium text-gray-800 flex-shrink-0">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="divider mb-4" />
                <div className="space-y-2 mb-4 text-sm">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>{formatPrice(totalPrice)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Shipping</span>
                    {shippingPrice === 0 ? (
                      <span className="text-green-500 font-medium">Free</span>
                    ) : (
                      <span>{formatPrice(shippingPrice)}</span>
                    )}
                  </div>
                </div>
                <div className="divider mb-4" />
                <div className="flex justify-between font-bold text-gray-800 mb-5">
                  <span>Total</span>
                  <span className="text-primary-500 text-lg">{formatPrice(orderTotal)}</span>
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full justify-center btn-lg"
                >
                  {loading ? "Placing Order..." : isOnlinePayment ? "Place Order & Pay" : "Place Order"}
                </button>
                {isOnlinePayment && (
                  <p className="text-xs text-gray-400 text-center mt-2">
                    You'll upload your payment screenshot after placing the order
                  </p>
                )}
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}