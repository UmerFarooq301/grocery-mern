import { Link } from "react-router-dom";
import { Trash2, Plus, Minus, ShoppingCart, ArrowRight } from "lucide-react";
import { useAppDispatch, useCart, useAuth } from "../../hooks/index.js";
import { updateCartItem, removeFromCart, clearCart } from "../../features/cart/cartSlice.js";
import { formatPrice } from "../../utils/index.js";
import Spinner from "../../components/ui/Spinner.jsx";

const SHIPPING_THRESHOLD = 2000;
const SHIPPING_CHARGE = 150;

export default function CartPage() {
  const dispatch = useAppDispatch();
  const { items, totalPrice, totalItems, loading } = useCart();
  const { isAuthenticated } = useAuth();

  const shippingPrice = totalPrice >= SHIPPING_THRESHOLD ? 0 : SHIPPING_CHARGE;
  const orderTotal = totalPrice + shippingPrice;

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center"><Spinner size="lg" /></div>;
  }

  if (!isAuthenticated) {
    return (
      <div className="page-wrapper flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <span className="text-6xl mb-4 block">🛒</span>
          <h2 className="text-xl font-bold text-gray-800 mb-2">Login to view your cart</h2>
          <p className="text-gray-400 mb-6">Sign in to see items added to your cart</p>
          <Link to="/login" className="btn-primary">Login to Continue</Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="page-wrapper flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <span className="text-6xl mb-4 block">🛒</span>
          <h2 className="text-xl font-bold text-gray-800 mb-2">Your cart is empty</h2>
          <p className="text-gray-400 mb-6">Add some fresh groceries to get started</p>
          <Link to="/shop" className="btn-primary">Browse Products</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page-wrapper">
      <div className="container-pad py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="section-title flex items-center gap-2">
            <ShoppingCart size={22} className="text-primary-500" /> Cart ({totalItems} items)
          </h1>
          <button
            onClick={() => dispatch(clearCart())}
            className="text-sm text-red-400 hover:text-red-500 font-medium transition-colors"
          >
            Clear Cart
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-3">
            {items.map((item) => {
              const product = item.product;
              return (
                <div key={item._id} className="card p-4 flex gap-4">
                  <Link to={`/product/${product?.slug}`} className="w-20 h-20 rounded-xl overflow-hidden bg-gray-50 flex-shrink-0">
                    {product?.images?.[0]?.url ? (
                      <img src={product.images[0].url} alt={product.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-2xl">🥦</div>
                    )}
                  </Link>

                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between gap-2">
                      <div>
                        <Link to={`/product/${product?.slug}`} className="font-semibold text-gray-800 text-sm hover:text-primary-500 transition-colors line-clamp-1">
                          {product?.name}
                        </Link>
                        <p className="text-xs text-gray-400 mt-0.5">{product?.unit}</p>
                      </div>
                      <button
                        onClick={() => dispatch(removeFromCart(item._id))}
                        className="text-gray-300 hover:text-red-400 transition-colors flex-shrink-0"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center border border-gray-200 rounded-lg">
                        <button
                          onClick={() => {
                            if (item.quantity === 1) {
                              dispatch(removeFromCart(item._id));
                            } else {
                              dispatch(updateCartItem({ itemId: item._id, quantity: item.quantity - 1 }));
                            }
                          }}
                          className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-primary-500 transition-colors"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-8 text-center text-sm font-semibold">{item.quantity}</span>
                        <button
                          onClick={() => dispatch(updateCartItem({ itemId: item._id, quantity: item.quantity + 1 }))}
                          disabled={item.quantity >= product?.stock}
                          className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-primary-500 transition-colors disabled:opacity-40"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <span className="font-bold text-gray-800">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="lg:col-span-1">
            <div className="card p-5 sticky top-24">
              <h2 className="font-bold text-gray-800 mb-4">Order Summary</h2>
              <div className="space-y-2.5 mb-4">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Subtotal ({totalItems} items)</span>
                  <span>{formatPrice(totalPrice)}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Shipping</span>
                  {shippingPrice === 0 ? (
                    <span className="text-green-500 font-medium">Free</span>
                  ) : (
                    <span>{formatPrice(shippingPrice)}</span>
                  )}
                </div>
                {shippingPrice > 0 && (
                  <p className="text-xs text-gray-400 bg-gray-50 rounded-lg p-2">
                    Add {formatPrice(SHIPPING_THRESHOLD - totalPrice)} more for free shipping
                  </p>
                )}
              </div>
              <div className="divider mb-4" />
              <div className="flex justify-between font-bold text-gray-800 mb-5">
                <span>Total</span>
                <span className="text-primary-500 text-lg">{formatPrice(orderTotal)}</span>
              </div>
              <Link to="/checkout" className="btn-primary w-full justify-center">
                Proceed to Checkout <ArrowRight size={16} />
              </Link>
              <Link to="/shop" className="btn-secondary w-full justify-center mt-2.5 text-sm">
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}