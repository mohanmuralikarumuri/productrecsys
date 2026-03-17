import { useEffect, useState } from "react";
import { Link, useOutletContext } from "react-router-dom";
import BackButton from "../components/BackButton";
import { getMyProfile, updateMyProfile } from "../services/authService";

export default function AccountPage() {
  const { logout } = useOutletContext();
  const [profile, setProfile] = useState({
    fullName: "",
    email: "",
    phone: ""
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getMyProfile();
        setProfile({
          fullName: data.fullName || "",
          email: data.email || "",
          phone: data.phone || ""
        });
      } catch {
        setProfile({ fullName: "", email: "", phone: "" });
      }
    };
    load();
  }, []);

  const saveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const data = await updateMyProfile(profile);
      setProfile({
        fullName: data.fullName || "",
        email: data.email || "",
        phone: data.phone || ""
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-5">
      <BackButton />
      <h1 className="font-display text-2xl font-bold text-slate-900">My Account</h1>

      <form onSubmit={saveProfile} className="max-w-2xl space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <input
          value={profile.fullName}
          onChange={(e) => setProfile((prev) => ({ ...prev, fullName: e.target.value }))}
          placeholder="Full Name"
          className="w-full rounded-lg border border-slate-200 px-3 py-2"
        />
        <input
          value={profile.email}
          onChange={(e) => setProfile((prev) => ({ ...prev, email: e.target.value }))}
          placeholder="Email"
          className="w-full rounded-lg border border-slate-200 px-3 py-2"
        />
        <input
          value={profile.phone}
          onChange={(e) => setProfile((prev) => ({ ...prev, phone: e.target.value }))}
          placeholder="Phone"
          className="w-full rounded-lg border border-slate-200 px-3 py-2"
        />
        <div className="flex flex-wrap gap-2">
          <button type="submit" className="rounded-lg bg-sky-500 px-4 py-2 text-sm font-semibold text-white" disabled={saving}>
            {saving ? "Saving..." : "Save Profile"}
          </button>
          <Link to="/address" className="rounded-lg bg-slate-800 px-4 py-2 text-sm font-semibold text-white">
            Manage Addresses
          </Link>
          <Link to="/my-orders" className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white">
            My Orders
          </Link>
          <button type="button" onClick={logout} className="rounded-lg bg-rose-500 px-4 py-2 text-sm font-semibold text-white">
            Logout
          </button>
        </div>
      </form>
    </div>
  );
}
