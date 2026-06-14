// export const ROUTES = {
//   HOME: "/",
//   SHOP: "/shop",
//   PRODUCT: "/product/:slug",
//   CART: "/cart",
//   CHECKOUT: "/checkout",
//   ORDER_SUCCESS: "/order-success/:id",
//   ORDER_TRACKING: "/orders/:id/track",
//   LOGIN: "/login",
//   REGISTER: "/register",
//   ACCOUNT: "/account",
//   ACCOUNT_ORDERS: "/account/orders",
//   ACCOUNT_WISHLIST: "/account/wishlist",
//   ACCOUNT_ADDRESSES: "/account/addresses",
//   ACCOUNT_PASSWORD: "/account/password",
//   ADMIN: "/admin",
//   ADMIN_PRODUCTS: "/admin/products",
//   ADMIN_CATEGORIES: "/admin/categories",
//   ADMIN_ORDERS: "/admin/orders",
//   ADMIN_USERS: "/admin/users",
//   NOT_FOUND: "*",
// };

// export const ORDER_STATUS_LABELS = {
//   pending:    { label: "Pending",    color: "warning" },
//   confirmed:  { label: "Confirmed",  color: "primary" },
//   processing: { label: "Processing", color: "primary" },
//   shipped:    { label: "Shipped",    color: "primary" },
//   delivered:  { label: "Delivered",  color: "success" },
//   cancelled:  { label: "Cancelled",  color: "danger"  },
//   refunded:   { label: "Refunded",   color: "gray"    },
// };

// export const PAYMENT_METHOD_LABELS = {
//   cod:       "Cash on Delivery",
//   card:      "Credit / Debit Card",
//   easypaisa: "Easypaisa",
//   jazzcash:  "JazzCash",
// };

// export const SORT_OPTIONS = [
//   { value: "newest",     label: "Newest First"   },
//   { value: "price-asc",  label: "Price: Low to High" },
//   { value: "price-desc", label: "Price: High to Low" },
//   { value: "rating",     label: "Top Rated"      },
//   { value: "popular",    label: "Most Popular"   },
// ];

// export const ITEMS_PER_PAGE = 12;


export const ROUTES = {
  HOME: "/",
  SHOP: "/shop",
  PRODUCT: "/product/:slug",
  CART: "/cart",
  CHECKOUT: "/checkout",
  ORDER_SUCCESS: "/order-success/:id",
  ORDER_TRACKING: "/orders/:id/track",
  LOGIN: "/login",
  REGISTER: "/register",
  ACCOUNT: "/account",
  ACCOUNT_ORDERS: "/account/orders",
  ACCOUNT_WISHLIST: "/account/wishlist",
  ACCOUNT_ADDRESSES: "/account/addresses",
  ACCOUNT_PASSWORD: "/account/password",
  ADMIN: "/admin",
  ADMIN_PRODUCTS: "/admin/products",
  ADMIN_CATEGORIES: "/admin/categories",
  ADMIN_ORDERS: "/admin/orders",
  ADMIN_USERS: "/admin/users",
  NOT_FOUND: "*",
};

export const ORDER_STATUS_LABELS = {
  pending:    "Pending",
  confirmed:  "Confirmed",
  processing: "Processing",
  shipped:    "Shipped",
  delivered:  "Delivered",
  cancelled:  "Cancelled",
  refunded:   "Refunded",
};

export const ORDER_STATUS_COLORS = {
  pending:    "warning",
  confirmed:  "primary",
  processing: "primary",
  shipped:    "primary",
  delivered:  "success",
  cancelled:  "danger",
  refunded:   "gray",
};

export const PAYMENT_METHOD_LABELS = {
  cod:           "Cash on Delivery",
  easypaisa:     "Easypaisa",
  jazzcash:      "JazzCash",
  bank_transfer: "Bank Transfer",
  debit_card:    "Debit / Credit Card",
};

export const SORT_OPTIONS = [
  { value: "newest",     label: "Newest First"        },
  { value: "price-asc",  label: "Price: Low to High"  },
  { value: "price-desc", label: "Price: High to Low"  },
  { value: "rating",     label: "Top Rated"           },
  { value: "popular",    label: "Most Popular"        },
];

export const ITEMS_PER_PAGE = 12;