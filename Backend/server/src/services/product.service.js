import Product from "../models/product.model.js";
import Category from "../models/category.model.js";
import ApiError from "../utils/ApiError.js";
import { deleteImage } from "../utils/uploadImage.js";
import { paginate } from "../utils/paginate.js";

export const getProducts = async (query) => {
  const { page, limit, skip, buildMeta } = paginate(query);

  const filter = { isActive: true };

  if (query.category) filter.category = query.category;
  if (query.brand) filter.brand = new RegExp(query.brand, "i");
  if (query.inStock === "true") filter.stock = { $gt: 0 };
  if (query.featured === "true") filter.isFeatured = true;

  if (query.minPrice || query.maxPrice) {
    filter.price = {};
    if (query.minPrice) filter.price.$gte = Number(query.minPrice);
    if (query.maxPrice) filter.price.$lte = Number(query.maxPrice);
  }

  if (query.search) {
    filter.$text = { $search: query.search };
  }

  const sortOptions = {
    newest: { createdAt: -1 },
    oldest: { createdAt: 1 },
    "price-asc": { price: 1 },
    "price-desc": { price: -1 },
    rating: { rating: -1 },
    popular: { numReviews: -1 },
  };

  const sort = sortOptions[query.sort] || { createdAt: -1 };

  const [products, total] = await Promise.all([
    Product.find(filter)
      .populate("category", "name slug")
      .sort(sort)
      .skip(skip)
      .limit(limit)
      .lean(),
    Product.countDocuments(filter),
  ]);

  return { products, pagination: buildMeta(total) };
};

export const getProductBySlug = async (slug) => {
  const product = await Product.findOne({ slug, isActive: true }).populate(
    "category",
    "name slug"
  );
  if (!product) throw new ApiError(404, "Product not found");
  return product;
};

export const getProductById = async (id) => {
  const product = await Product.findById(id).populate("category", "name slug");
  if (!product) throw new ApiError(404, "Product not found");
  return product;
};

export const createProduct = async (data, files) => {
  const category = await Category.findById(data.category);
  if (!category) throw new ApiError(400, "Invalid category");

  const images = files?.length
    ? files.map((f) => ({ url: f.path, publicId: f.filename }))
    : [];

  if (data.tags && typeof data.tags === "string") {
    data.tags = data.tags.split(",").map((t) => t.trim().toLowerCase());
  }

  const product = await Product.create({ ...data, images });
  return product;
};

export const updateProduct = async (id, data, files) => {
  const product = await Product.findById(id);
  if (!product) throw new ApiError(404, "Product not found");

  if (data.category) {
    const category = await Category.findById(data.category);
    if (!category) throw new ApiError(400, "Invalid category");
  }

  if (files?.length) {
    for (const img of product.images) {
      await deleteImage(img.publicId);
    }
    data.images = files.map((f) => ({ url: f.path, publicId: f.filename }));
  }

  if (data.tags && typeof data.tags === "string") {
    data.tags = data.tags.split(",").map((t) => t.trim().toLowerCase());
  }

  Object.assign(product, data);
  await product.save();
  return product;
};

export const deleteProduct = async (id) => {
  const product = await Product.findById(id);
  if (!product) throw new ApiError(404, "Product not found");

  for (const img of product.images) {
    await deleteImage(img.publicId);
  }

  await product.deleteOne();
};

export const addReview = async (productId, userId, userName, reviewData) => {
  const product = await Product.findById(productId);
  if (!product) throw new ApiError(404, "Product not found");

  const alreadyReviewed = product.reviews.find(
    (r) => r.user.toString() === userId.toString()
  );
  if (alreadyReviewed) throw new ApiError(409, "You have already reviewed this product");

  product.reviews.push({ user: userId, name: userName, ...reviewData });
  product.recalculateRating();
  await product.save();

  return product;
};

export const getFeaturedProducts = async (limit = 8) => {
  return Product.find({ isFeatured: true, isActive: true, stock: { $gt: 0 } })
    .populate("category", "name slug")
    .sort({ rating: -1 })
    .limit(limit)
    .lean();
};

export const getRelatedProducts = async (productId, categoryId, limit = 6) => {
  return Product.find({
    _id: { $ne: productId },
    category: categoryId,
    isActive: true,
    stock: { $gt: 0 },
  })
    .limit(limit)
    .lean();
};