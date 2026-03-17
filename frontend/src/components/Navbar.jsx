import { Heart, ShoppingCart, UserCircle2 } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import SearchBar from "./SearchBar";

export default function Navbar({ searchText, onSearch, cartCount, wishlistCount }) {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-[1500px] items-center gap-4 px-4 py-3 md:px-6">
        <button
          type="button"
          onClick={() => navigate("/home")}
          className="rounded-xl bg-gradient-to-r from-sky-500 to-cyan-400 px-4 py-2 font-display text-lg font-bold text-white shadow-glow"
        >
          SmartShopping
        </button>

        <div className="flex-1">
          <SearchBar value={searchText} onChange={onSearch} />
        </div>

        <div className="flex items-center gap-2 text-slate-700">
          <Link
            to="/wishlist"
            className={`relative rounded-xl px-3 py-2 transition hover:bg-slate-100 ${location.pathname === "/wishlist" ? "bg-slate-100" : ""}`}
            aria-label="wishlist"
          >
            <Heart size={20} />
            {wishlistCount > 0 ? (
              <span className="absolute -right-1 -top-1 rounded-full bg-rose-500 px-1.5 text-[10px] font-bold text-white">
                {wishlistCount}
              </span>
            ) : null}
          </Link>

          <Link
            to="/cart"
            className={`relative rounded-xl px-3 py-2 transition hover:bg-slate-100 ${location.pathname === "/cart" ? "bg-slate-100" : ""}`}
            aria-label="cart"
          >
            <ShoppingCart size={20} />
            {cartCount > 0 ? (
              <span className="absolute -right-1 -top-1 rounded-full bg-sky-500 px-1.5 text-[10px] font-bold text-white">
                {cartCount}
              </span>
            ) : null}
          </Link>

          <Link
            to="/account"
            className={`rounded-xl px-3 py-2 transition hover:bg-slate-100 ${location.pathname === "/account" ? "bg-slate-100" : ""}`}
            aria-label="account"
          >
            <UserCircle2 size={22} />
          </Link>
        </div>
      </div>
    </header>
  );
}
