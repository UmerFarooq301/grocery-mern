import Cart from "../models/cart.model.js";
import Product from "../models/product.model.js";
import ApiError from "../utils/ApiError.js";

export const getCart = async (userId) => {
  const cart = await Cart.findOne({ user: userId }).populate(
    "items.product",
    "name images price discountPrice stock isActive unit slug"
  );

  if (!cart) {
    return { items: [], totalItems: 0, totalPrice: 0 };
  }

  const validItems = cart.items.filter(
    (item) => item.product && item.product.isActive
  );

  if (validItems.length !== cart.items.length) {
    cart.items = validItems;
    await cart.save();
  }

  return cart;
};

export const addToCart = async (userId, productId, quantity) => {
  const product = await Product.findById(productId);
  if (!product) throw new ApiError(404, "Product not found");
  if (!product.isActive) throw new ApiError(400, "Product is no longer available");
  if (product.stock < quantity) {
    throw new ApiError(400, `Only ${product.stock} units available in stock`);
  }

  const effectivePrice = product.discountPrice > 0 ? product.discountPrice : product.price;

  let cart = await Cart.findOne({ user: userId });

  if (!cart) {
    cart = await Cart.create({
      user: userId,
      items: [{ product: productId, quantity, price: effectivePrice }],
    });
  } else {
    const existingItem = cart.items.find(
      (item) => item.product.toString() === productId
    );

    if (existingItem) {
      const newQty = existingItem.quantity + quantity;
      if (newQty > product.stock) {
        throw new ApiError(400, `Only ${product.stock} units available in stock`);
      }
      existingItem.quantity = newQty;
      existingItem.price = effectivePrice;
    } else {
      cart.items.push({ product: productId, quantity, price: effectivePrice });
    }

    await cart.save();
  }

  return cart.populate("items.product", "name images price discountPrice stock unit slug");
};

export const updateCartItem = async (userId, itemId, quantity) => {
  const cart = await Cart.findOne({ user: userId });
  if (!cart) throw new ApiError(404, "Cart not found");

  const item = cart.items.id(itemId);
  if (!item) throw new ApiError(404, "Item not found in cart");

  const product = await Product.findById(item.product);
  if (!product) throw new ApiError(404, "Product no longer exists");
  if (quantity > product.stock) {
    throw new ApiError(400, `Only ${product.stock} units available in stock`);
  }

  item.quantity = quantity;
  await cart.save();

  return cart.populate("items.product", "name images price discountPrice stock unit slug");
};

export const removeFromCart = async (userId, itemId) => {
  const cart = await Cart.findOne({ user: userId });
  if (!cart) throw new ApiError(404, "Cart not found");

  const item = cart.items.id(itemId);
  if (!item) throw new ApiError(404, "Item not found in cart");

  cart.items.pull(itemId);
  await cart.save();

  return cart.populate("items.product", "name images price discountPrice stock unit slug");
};

export const clearCart = async (userId) => {
  await Cart.findOneAndUpdate({ user: userId }, { items: [] });
};