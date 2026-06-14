import { NavLink, Outlet } from "react-router-dom";
import { User, ShoppingBag, Heart, MapPin, Lock } from "lucide-react";
import { useAuth } from "../../hooks/index.js";
import { getInitials } from "../../utils/index.js";

const NAV_ITEMS = [
  { to: "/account", icon: User, label: "My Profile", end: true },
  { to: "/account/orders", icon: ShoppingBag, label: "My Orders" },
  { to: "/account/wishlist", icon: Heart, label: "Wishlist" },
  { to: "/account/addresses", icon: MapPin, label: "Addresses" },
  { to: "/account/password", icon: Lock, label: "Change Password" },
];

export default function AccountLayout() {
  const { user } = useAuth();

  return (
    <div className="page-wrapper">
      <div className="container-pad py-8">
        <div className="flex flex-col lg:flex-row gap-6">
          <aside className="lg:w-60 flex-shrink-0">
            <div className="card p-5 mb-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center font-bold text-lg flex-shrink-0">
                  {user?.avatar?.url ? (
                    <img src={user.avatar.url} alt={user.name} className="w-full h-full rounded-full object-cover" />
                  ) : (
                    getInitials(user?.name)
                  )}
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-gray-800 truncate">{user?.name}</p>
                  <p className="text-xs text-gray-400 truncate">{user?.email}</p>
                </div>
              </div>
            </div>

            <nav className="card p-2">
              {NAV_ITEMS.map(({ to, icon: Icon, label, end }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={end}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-primary-50 text-primary-600"
                        : "text-gray-600 hover:bg-gray-50"
                    }`
                  }
                >
                  <Icon size={16} />
                  {label}
                </NavLink>
              ))}
            </nav>
          </aside>

          <div className="flex-1 min-w-0">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
}