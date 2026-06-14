export const ROLES = Object.freeze({
  CUSTOMER: "customer",
  ADMIN: "admin",
});

export const ORDER_STATUS = Object.freeze({
  PENDING: "pending",
  CONFIRMED: "confirmed",   
  PROCESSING: "processing",
  SHIPPED: "shipped",       
  DELIVERED: "delivered",   
  CANCELLED: "cancelled",   
  REFUNDED: "refunded",     
});

export const PAYMENT_METHODS = Object.freeze({
  COD: "cod",         
  CARD: "card",
  EASYPAISA: "easypaisa",
  JAZZCASH: "jazzcash",
});

export const PAYMENT_STATUS = Object.freeze({
  PENDING: "pending",
  PAID: "paid",
  FAILED: "failed",
  REFUNDED: "refunded",
});

export const CLOUDINARY_FOLDERS = Object.freeze({
  PRODUCTS: "grocery-mern/products",
  CATEGORIES: "grocery-mern/categories",
  AVATARS: "grocery-mern/avatars",
  BANNERS: "grocery-mern/banners",
});

export const COOKIE_NAMES = Object.freeze({
  REFRESH_TOKEN: "refreshToken",
});

export const HTTP_STATUS = Object.freeze({
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  UNPROCESSABLE: 422,
  TOO_MANY_REQUESTS: 429,
  INTERNAL_SERVER_ERROR: 500,
});