import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-white via-orange-100 to-orange-200 border-t border-orange-300">
      <div className="container-pad py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-16">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl">🛒</span>
              <span className="text-gray-900 font-bold text-lg">FreshMart</span>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">
              Fresh groceries delivered to your doorstep. Quality you can trust, prices you'll love.
            </p>
          </div>

          <div>
            <h4 className="text-gray-900 font-semibold mb-3">Shop</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link to="/shop" className="hover:text-primary-400 transition-colors">All Products</Link></li>
              <li><Link to="/shop?featured=true" className="hover:text-primary-400 transition-colors">Featured Items</Link></li>
              <li><Link to="/shop?inStock=true" className="hover:text-primary-400 transition-colors">In Stock</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-gray-900 font-semibold mb-3">Account</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link to="/account" className="hover:text-primary-400 transition-colors">My Profile</Link></li>
              <li><Link to="/account/orders" className="hover:text-primary-400 transition-colors">My Orders</Link></li>
              <li><Link to="/account/wishlist" className="hover:text-primary-400 transition-colors">Wishlist</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-gray-900 font-semibold mb-3">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>📍 Lahore, Punjab, Pakistan</li>
              <li>📞 +92 300 0000000</li>
              <li>✉️ grocery781@freshmart.pk</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-orange-100 mt-8 pt-6 flex flex-col sm:flex-row items-center gap-3 text-sm text-gray-500 justify-center">
          <p>© {new Date().getFullYear()} FreshMart. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}