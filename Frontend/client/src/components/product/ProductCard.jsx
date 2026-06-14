import { Link } from "react-router-dom";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { useAppDispatch, useAuth, useIsInWishlist } from "../../hooks/index.js";
import { addToCart } from "../../features/cart/cartSlice.js";
import { toggleWishlist } from "../../features/wishlist/wishlistSlice.js";
import { formatPrice, truncate } from "../../utils/index.js";

export default function ProductCard({ product }) {
  const dispatch = useAppDispatch();
  const { isAuthenticated } = useAuth();
  const isWishlisted = useIsInWishlist(product._id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    dispatch(addToCart({ productId: product._id, quantity: 1 }));
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    if (isAuthenticated) dispatch(toggleWishlist(product._id));
  };

  const effectivePrice = product.discountPrice > 0 ? product.discountPrice : product.price;
  const hasDiscount = product.discountPrice > 0 && product.discountPrice < product.price;
  const discountPercent = hasDiscount
    ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
    : 0;

  return (
    <Link to={`/product/${product.slug}`} className="card-hover group flex flex-col overflow-hidden">
      <div className="relative aspect-square bg-gray-50 overflow-hidden">
        {product.images?.[0]?.url ? (
          <img
            src={product.images[0].url}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-5xl">🥦</div>
        )}

        {hasDiscount && (
          <span className="absolute top-2 left-2 badge bg-primary-500 text-white text-xs font-bold px-2 py-0.5 rounded-md">
            -{discountPercent}%
          </span>
        )}

        {product.stock === 0 && (
          <div className="absolute inset-0 bg-white/70 flex items-center justify-center">
            <span className="badge-gray text-sm font-semibold px-3 py-1">Out of Stock</span>
          </div>
        )}

        {isAuthenticated && (
          <button
            onClick={handleWishlist}
            className={`absolute top-2 right-2 w-8 h-8 rounded-full flex items-center justify-center shadow transition-colors ${
              isWishlisted
                ? "bg-red-500 text-white"
                : "bg-white text-gray-400 hover:text-red-400 opacity-0 group-hover:opacity-100"
            }`}
          >
            <Heart size={15} fill={isWishlisted ? "currentColor" : "none"} />
          </button>
        )}
      </div>

      <div className="p-3 flex flex-col flex-1">
        <p className="text-xs text-primary-500 font-medium mb-0.5">
          {product.category?.name || ""}
        </p>
        <h3 className="text-sm font-semibold text-gray-800 leading-snug mb-1">
          {truncate(product.name, 45)}
        </h3>
        <p className="text-xs text-gray-400 mb-2">{product.unit}</p>

        {product.numReviews > 0 && (
          <div className="flex items-center gap-1 mb-2">
            <Star size={12} className="text-yellow-400 fill-yellow-400" />
            <span className="text-xs text-gray-500">
              {product.rating} ({product.numReviews})
            </span>
          </div>
        )}

        <div className="mt-auto flex items-center justify-between gap-2">
          <div>
            <span className="text-base font-bold text-gray-800">
              {formatPrice(effectivePrice)}
            </span>
            {hasDiscount && (
              <span className="text-xs text-gray-400 line-through ml-1.5">
                {formatPrice(product.price)}
              </span>
            )}
          </div>

          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className="w-8 h-8 rounded-lg bg-primary-500 hover:bg-primary-600 text-white flex items-center justify-center transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex-shrink-0"
          >
            <ShoppingCart size={15} />
          </button>
        </div>
      </div>
    </Link>
  );
}