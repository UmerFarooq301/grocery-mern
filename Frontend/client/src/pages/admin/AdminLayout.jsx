import { NavLink, Outlet } from "react-router-dom";
import { LayoutDashboard, Package, Tag, ShoppingBag, Users, LogOut } from "lucide-react";
import { useAppDispatch } from "../../hooks/index.js";
import { logoutUser } from "../../features/auth/authSlice.js";
import { resetCart } from "../../features/cart/cartSlice.js";
import { useNavigate } from "react-router-dom";

const NAV_ITEMS = [
  { to: "/admin", icon: LayoutDashboard, label: "Dashboard", end: true },
  { to: "/admin/products", icon: Package, label: "Products" },
  { to: "/admin/categories", icon: Tag, label: "Categories" },
  { to: "/admin/orders", icon: ShoppingBag, label: "Orders" },
  { to: "/admin/users", icon: Users, label: "Users" },
];

export default function AdminLayout() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await dispatch(logoutUser());
    dispatch(resetCart());
    navigate("/");
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <aside className="w-56 bg-gradient-to-b from-white via-orange-50 to-orange-100 border-r border-orange-200 flex-shrink-0 hidden md:flex flex-col">
        <div className="p-5 border-b border-gray-700">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🛒</span>
            <div>
              <p className="text-gray-900 font-bold text-sm">FreshMart</p>
              <p className="text-orange-600 text-xs">Admin Panel</p>
            </div>
          </div>
        </div>
        <nav className="flex-1 p-3 space-y-0.5">
          {NAV_ITEMS.map(({ to, icon: Icon, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                          ? "bg-orange-500 text-white shadow-md"
                          : "text-gray-700 hover:bg-orange-100 hover:text-orange-600"
                }`
              }
            >
              <Icon size={17} />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="p-3 border-t border-gray-700">
          <button onClick={handleLogout} className="flex items-center gap-3 px-3 py-2.5 w-full rounded-lg text-sm font-medium text-gray-300 hover:bg-gray-700 hover:text-white transition-colors">
            <LogOut size={17} /> Logout
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-auto">
        <div className="p-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
}