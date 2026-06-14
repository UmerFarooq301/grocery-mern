import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ShoppingCart, Heart, Star, ChevronLeft, Plus, Minus, Package } from "lucide-react";
import { productAPI } from "../../services/api.js";
import { useAppDispatch, useAuth, useIsInWishlist } from "../../hooks/index.js";
import { addToCart } from "../../features/cart/cartSlice.js";
import { toggleWishlist } from "../../features/wishlist/wishlistSlice.js";
import { formatPrice, formatDate } from "../../utils/index.js";
import ProductGrid from "../../components/product/ProductGrid.jsx";
import Spinner from "../../components/ui/Spinner.jsx";

export default function ProductPage() {
  const { slug } = useParams();
  const dispatch = useAppDispatch();
  const { isAuthenticated, user } = useAuth();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: "" });
  const [reviewLoading, setReviewLoading] = useState(false);

  const isWishlisted = useIsInWishlist(product?._id);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const res = await productAPI.getBySlug(slug);
        const prod = res.data.data;
        setProduct(prod);
        setActiveImage(0);
        const relRes = await productAPI.getRelated(prod._id);
        setRelated(relRes.data.data);
      } catch {
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [slug]);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center"><Spinner size="lg" /></div>;
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <span className="text-5xl">🔍</span>
        <p className="text-gray-500 font-medium">Product not found</p>
        <Link to="/shop" className="link">Back to Shop</Link>
      </div>
    );
  }

  const effectivePrice = product.discountPrice > 0 ? product.discountPrice : product.price;
  const hasDiscount = product.discountPrice > 0 && product.discountPrice < product.price;

  const handleAddToCart = () => {
    dispatch(addToCart({ productId: product._id, quantity }));
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    setReviewLoading(true);
    try {
      const res = await productAPI.addReview(product._id, reviewForm);
      setProduct(res.data.data);
      setReviewForm({ rating: 5, comment: "" });
    } catch {
    } finally {
      setReviewLoading(false);
    }
  };

  const alreadyReviewed = product.reviews?.some((r) => r.user === user?._id);

  return (
    <div className="page-wrapper">
      <div className="container-pad py-6">
        <Link to="/shop" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-primary-500 mb-6 transition-colors">
          <ChevronLeft size={16} /> Back to Shop
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <div>
            <div className="aspect-square rounded-2xl overflow-hidden bg-gray-50 mb-3">
              {product.images?.[activeImage]?.url ? (
                <img
                  src={product.images[activeImage].url}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-7xl">🥦</div>
              )}
            </div>
            {product.images?.length > 1 && (
              <div className="flex gap-2">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition-colors ${i === activeImage ? "border-primary-500" : "border-gray-200"}`}
                  >
                    <img src={img.url} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div>
            <p className="text-sm text-primary-500 font-medium mb-1">{product.category?.name}</p>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2">{product.name}</h1>

            {product.brand && (
              <p className="text-sm text-gray-400 mb-3">Brand: <span className="text-gray-600 font-medium">{product.brand}</span></p>
            )}

            {product.numReviews > 0 && (
              <div className="flex items-center gap-2 mb-4">
                <div className="flex">
                  {[1,2,3,4,5].map((s) => (
                    <Star key={s} size={16} className={s <= Math.round(product.rating) ? "text-yellow-400 fill-yellow-400" : "text-gray-200 fill-gray-200"} />
                  ))}
                </div>
                <span className="text-sm text-gray-500">{product.rating} ({product.numReviews} reviews)</span>
              </div>
            )}

            <div className="flex items-baseline gap-3 mb-4">
              <span className="text-3xl font-extrabold text-gray-800">{formatPrice(effectivePrice)}</span>
              {hasDiscount && (
                <>
                  <span className="text-lg text-gray-400 line-through">{formatPrice(product.price)}</span>
                  <span className="badge-primary text-xs font-bold">
                    {Math.round(((product.price - product.discountPrice) / product.price) * 100)}% OFF
                  </span>
                </>
              )}
            </div>

            <p className="text-sm text-gray-500 mb-1">Unit: <span className="font-medium text-gray-700">{product.unit}</span></p>

            <div className="flex items-center gap-2 mb-6">
              {product.stock > 0 ? (
                <>
                  <span className="badge-success">In Stock</span>
                  {product.stock <= 10 && (
                    <span className="text-xs text-orange-500 font-medium">Only {product.stock} left</span>
                  )}
                </>
              ) : (
                <span className="badge-danger">Out of Stock</span>
              )}
            </div>

            <p className="text-gray-600 text-sm leading-relaxed mb-6">{product.description}</p>

            {product.stock > 0 && (
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center border border-gray-200 rounded-lg">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-10 h-10 flex items-center justify-center text-gray-500 hover:text-primary-500 transition-colors"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="w-10 text-center font-semibold text-gray-800">{quantity}</span>
                  <button
                    onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                    className="w-10 h-10 flex items-center justify-center text-gray-500 hover:text-primary-500 transition-colors"
                  >
                    <Plus size={16} />
                  </button>
                </div>
                <button onClick={handleAddToCart} className="btn-primary flex-1">
                  <ShoppingCart size={18} /> Add to Cart
                </button>
                {isAuthenticated && (
                  <button
                    onClick={() => dispatch(toggleWishlist(product._id))}
                    className={`w-11 h-11 rounded-lg border flex items-center justify-center transition-colors ${isWishlisted ? "border-red-400 bg-red-50 text-red-500" : "border-gray-200 text-gray-400 hover:border-red-300 hover:text-red-400"}`}
                  >
                    <Heart size={18} fill={isWishlisted ? "currentColor" : "none"} />
                  </button>
                )}
              </div>
            )}

            {product.tags?.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-4">
                {product.tags.map((tag) => (
                  <span key={tag} className="badge-gray text-xs">{tag}</span>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="card p-6 mb-10">
          <h2 className="font-bold text-gray-800 text-lg mb-5 flex items-center gap-2">
            <Star size={18} className="text-primary-500" /> Customer Reviews
          </h2>

          {product.reviews?.length === 0 && (
            <p className="text-gray-400 text-sm mb-6">No reviews yet. Be the first to review!</p>
          )}

          <div className="space-y-4 mb-6">
            {product.reviews?.map((review) => (
              <div key={review._id} className="border-b border-gray-100 pb-4 last:border-0 last:pb-0">
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center text-xs font-bold">
                      {review.name?.[0]?.toUpperCase()}
                    </div>
                    <span className="font-medium text-sm text-gray-800">{review.name}</span>
                  </div>
                  <span className="text-xs text-gray-400">{formatDate(review.createdAt)}</span>
                </div>
                <div className="flex mb-1.5 ml-10">
                  {[1,2,3,4,5].map((s) => (
                    <Star key={s} size={13} className={s <= review.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-200 fill-gray-200"} />
                  ))}
                </div>
                <p className="text-sm text-gray-600 ml-10">{review.comment}</p>
              </div>
            ))}
          </div>

          {isAuthenticated && !alreadyReviewed && (
            <form onSubmit={handleSubmitReview} className="border-t border-gray-100 pt-5">
              <p className="font-semibold text-gray-700 mb-3 text-sm">Write a Review</p>
              <div className="flex gap-1 mb-3">
                {[1,2,3,4,5].map((s) => (
                  <button key={s} type="button" onClick={() => setReviewForm((p) => ({ ...p, rating: s }))}>
                    <Star size={22} className={s <= reviewForm.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300 fill-gray-300"} />
                  </button>
                ))}
              </div>
              <textarea
                value={reviewForm.comment}
                onChange={(e) => setReviewForm((p) => ({ ...p, comment: e.target.value }))}
                placeholder="Share your experience..."
                rows={3}
                required
                className="input resize-none mb-3"
              />
              <button type="submit" disabled={reviewLoading} className="btn-primary btn-sm">
                {reviewLoading ? "Submitting..." : "Submit Review"}
              </button>
            </form>
          )}
        </div>

        {related.length > 0 && (
          <div>
            <h2 className="section-title mb-6 flex items-center gap-2">
              <Package size={20} className="text-primary-500" /> Related Products
            </h2>
            <ProductGrid products={related} />
          </div>
        )}
      </div>
    </div>
  );
}