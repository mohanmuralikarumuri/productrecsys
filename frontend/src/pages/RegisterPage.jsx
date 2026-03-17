import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import BackButton from "../components/BackButton";
import { register } from "../services/authService";

function validateUsername(value) {
  return /^[a-zA-Z][a-zA-Z0-9_]{3,19}$/.test(value);
}

function validateEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function validatePhone(value) {
  return /^[6-9]\d{9}$/.test(value);
}

function validatePassword(value) {
  return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,32}$/.test(value);
}

export default function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: "",
    email: "",
    phone: "",
    password: "",
    fullName: ""
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const checks = useMemo(
    () => ({
      username: validateUsername(form.username),
      email: validateEmail(form.email),
      phone: validatePhone(form.phone),
      password: validatePassword(form.password)
    }),
    [form]
  );

  const allValid = Object.values(checks).every(Boolean);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!allValid) {
      setError("Please provide valid registration details.");
      return;
    }

    setLoading(true);
    try {
      await register(form);
      navigate("/login");
    } catch {
      setError("Registration failed. Username or email may already exist.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto flex min-h-screen max-w-xl flex-col justify-center px-4">
      <BackButton className="mb-4 self-start" />
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl">
        <h1 className="font-display text-3xl font-bold text-slate-900">Create your account</h1>
        <form onSubmit={handleSubmit} className="mt-6 space-y-3">
          <input
            placeholder="Enter Full Name"
            value={form.fullName}
            onChange={(e) => setForm((prev) => ({ ...prev, fullName: e.target.value }))}
            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm"
            required
          />
          <input
            placeholder="Choose Username"
            value={form.username}
            onChange={(e) => setForm((prev) => ({ ...prev, username: e.target.value }))}
            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm"
            required
          />
          <input
            placeholder="Enter Email"
            value={form.email}
            onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm"
            required
          />
          <input
            placeholder="Enter Mobile Number"
            value={form.phone}
            onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm"
            required
          />
          <input
            type="password"
            placeholder="Create Strong Password"
            value={form.password}
            onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm"
            required
          />

          <ul className="space-y-1 text-xs text-slate-500">
            <li className={checks.username ? "text-emerald-600" : ""}>Username: 4-20 chars, starts with letter.</li>
            <li className={checks.email ? "text-emerald-600" : ""}>Email must be valid format.</li>
            <li className={checks.phone ? "text-emerald-600" : ""}>Phone must be a valid 10-digit Indian number.</li>
            <li className={checks.password ? "text-emerald-600" : ""}>Password: 8+ with uppercase, lowercase, number, symbol.</li>
          </ul>

          {error ? <p className="text-sm text-rose-600">{error}</p> : null}

          <button
            type="submit"
            className="w-full rounded-xl bg-sky-500 py-3 font-semibold text-white"
            disabled={loading}
          >
            {loading ? "Creating account..." : "Register"}
          </button>
        </form>

        <p className="mt-4 text-sm text-slate-600">
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-sky-600">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
