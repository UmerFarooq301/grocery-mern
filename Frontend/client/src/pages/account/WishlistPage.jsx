import { useAppDispatch, useWishlist } from "../../hooks/index.js";
import { toggleWishlist } from "../../features/wishlist/wishlistSlice.js";
import { addToCart } from "../../features/cart/cartSlice.js";
import { Link } from "react-router-dom";
import { Heart, ShoppingCart } from "lucide-react";
import { formatPrice } from "../../utils/index.js";

export default function WishlistPage() {
  const dispatch = useAppDispatch();
  const { products } = useWishlist();

  return (
    <div className="card p-6">
      <h2 className="font-bold text-gray-800 text-lg mb-5 flex items-center gap-2">
        <Heart size={18} className="text-primary-500" /> Wishlist ({products.length})
      </h2>

      {products.length === 0 ? (
        <div className="text-center py-12">
          <Heart size={40} className="text-gray-200 mx-auto mb-3" />
          <p className="text-gray-400">Your wishlist is empty</p>
          <Link to="/shop" className="link text-sm mt-2 inline-block">Browse Products</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 gap-3">
          {products.map((product) => {
            const effectivePrice = product.discountPrice > 0 ? product.discountPrice : product.price;
            return (
              <div key={product._id} className="border border-gray-100 rounded-xl overflow-hidden hover:border-gray-200 transition-colors">
                <Link to={`/product/${product.slug}`} className="block aspect-square bg-gray-50">
                  {product.images?.[0]?.url ? (
                    <img src={product.images[0].url} alt={product.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-4xl">🥦</div>
                  )}
                </Link>
                <div className="p-3">
                  <Link to={`/product/${product.slug}`} className="text-sm font-semibold text-gray-800 hover:text-primary-500 line-clamp-1 transition-colors">
                    {product.name}
                  </Link>
                  <p className="font-bold text-primary-500 text-sm mt-1">{formatPrice(effectivePrice)}</p>
                  <div className="flex gap-2 mt-2.5">
                    <button
                      onClick={() => dispatch(addToCart({ productId: product._id, quantity: 1 }))}
                      disabled={product.stock === 0}
                      className="btn-primary btn-sm flex-1"
                    >
                      <ShoppingCart size={13} /> Add
                    </button>
                    <button
                      onClick={() => dispatch(toggleWishlist(product._id))}
                      className="w-8 h-8 rounded-lg border border-red-200 text-red-400 hover:bg-red-50 flex items-center justify-center transition-colors"
                    >
                      <Heart size={13} fill="currentColor" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}