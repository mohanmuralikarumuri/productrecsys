import { Link, useNavigate, useOutletContext } from "react-router-dom";
import BackButton from "../components/BackButton";
import WishlistItem from "../components/WishlistItem";

export default function WishlistPage() {
  const navigate = useNavigate();
  const { shop } = useOutletContext();

  return (
    <div className="space-y-5">
      <BackButton />
      <h1 className="font-display text-2xl font-bold text-slate-900">My Wishlist</h1>

      {!shop.wishlist.length ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
          <p className="text-slate-600">No saved products yet.</p>
          <Link to="/home" className="mt-4 inline-block rounded-lg bg-sky-500 px-4 py-2 text-sm font-semibold text-white">
            Discover Products
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {shop.wishlist.map((item) => (
            <WishlistItem
              key={item.id}
              item={item}
              onAddToCart={(current) => shop.addProductToCart(current.product)}
              onRemove={(current) => shop.toggleProductWishlist(current.product)}
            />
          ))}
          <button
            type="button"
            onClick={() => navigate("/cart")}
            className="rounded-lg bg-slate-800 px-4 py-2 text-sm font-semibold text-white"
          >
            Go to Cart
          </button>
        </div>
      )}
    </div>
  );
}
