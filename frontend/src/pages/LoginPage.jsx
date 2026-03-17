import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../services/authService";

export default function LoginPage({ onLogin }) {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const result = await login({ username, password });
      onLogin({ token: result.token, user: result.user });
      navigate("/home");
    } catch (error) {
      const status = error?.response?.status;
      if (!status) {
        setError("Cannot connect to backend. Please start backend and try again.");
      } else if (status === 401 || status === 403) {
        setError("Invalid username or password.");
      } else {
        setError("Login failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-xl">
        <h1 className="font-display text-3xl font-bold text-slate-900">Login to SmartShopping</h1>
        <p className="mt-2 text-sm text-slate-500">Sign in with username and password to continue.</p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter Username"
            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm"
            required
          />
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            placeholder="Enter Password"
            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm"
            required
          />

          {error ? <p className="text-sm text-rose-600">{error}</p> : null}

          <button
            type="submit"
            className="w-full rounded-xl bg-sky-500 py-3 font-semibold text-white transition hover:bg-sky-600"
            disabled={loading}
          >
            {loading ? "Signing in..." : "Login"}
          </button>
        </form>

        <p className="mt-4 text-sm text-slate-600">
          New user?{" "}
          <Link to="/register" className="font-semibold text-sky-600">
            Register now
          </Link>
        </p>
      </div>
    </div>
  );
}
