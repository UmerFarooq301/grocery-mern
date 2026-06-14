import Wishlist from "../models/wishlist.model.js";
import Product from "../models/product.model.js";
import ApiError from "../utils/ApiError.js";

export const getWishlist = async (userId) => {
  const wishlist = await Wishlist.findOne({ user: userId }).populate(
    "products",
    "name images price discountPrice stock isActive rating slug unit"
  );

  if (!wishlist) return { products: [] };

  const activeProducts = wishlist.products.filter((p) => p && p.isActive);
  if (activeProducts.length !== wishlist.products.length) {
    wishlist.products = activeProducts.map((p) => p._id);
    await wishlist.save();
  }

  return wishlist;
};

export const toggleWishlist = async (userId, productId) => {
  const product = await Product.findById(productId);
  if (!product) throw new ApiError(404, "Product not found");

  let wishlist = await Wishlist.findOne({ user: userId });

  if (!wishlist) {
    wishlist = await Wishlist.create({
      user: userId,
      products: [productId],
    });
    return { wishlist, added: true };
  }

  const exists = wishlist.products.some(
    (id) => id.toString() === productId
  );

  if (exists) {
    wishlist.products = wishlist.products.filter(
      (id) => id.toString() !== productId
    );
    await wishlist.save();
    return { wishlist, added: false };
  } else {
    wishlist.products.push(productId);
    await wishlist.save();
    return { wishlist, added: true };
  }
};

export const isInWishlist = async (userId, productId) => {
  const wishlist = await Wishlist.findOne({ user: userId });
  if (!wishlist) return false;
  return wishlist.products.some((id) => id.toString() === productId);
};