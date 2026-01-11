import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

const Login: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr(null);
    setLoading(true);
    try {
      const user = await login({ username: id, password });
      // Navigate based on actual role from token
      navigate(user.role === "admin" ? "/admin" : "/", { replace: true });
    } catch (error: any) {
      setErr(error?.message ?? "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 to-sky-800 p-6">
      <div className="relative w-full max-w-3xl">
        <div className="absolute -left-10 -top-10 w-48 h-48 rounded-full bg-gradient-to-tr from-purple-400 to-indigo-500 opacity-40 filter blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute -right-8 -bottom-8 w-56 h-56 rounded-full bg-gradient-to-br from-rose-400 to-orange-400 opacity-40 filter blur-3xl animate-blob animation-delay-4000"></div>

        <div className="relative bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 md:p-12 shadow-xl">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-yellow-300 to-pink-500 rounded-lg flex items-center justify-center text-xl font-bold animate-pulse">
              AI
            </div>
            <div>
              <h1 className="text-2xl font-semibold text-white">
                Welcome back
              </h1>
              <p className="text-sm text-slate-200/80">
                Sign in with your role to continue
              </p>
            </div>
          </div>

          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="text-sm text-slate-200">Username</label>
              <input
                value={id}
                onChange={(e) => setId(e.target.value)}
                className="w-full mt-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-400"
                placeholder="Enter user id"
                required
              />
            </div>

            <div>
              <label className="text-sm text-slate-200">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full mt-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-sky-400"
                placeholder="Enter password"
                required
              />
            </div>

            {/* Login only requires username + password. Role is determined by the backend token. */}

            {err && <div className="text-rose-400 text-sm">{err}</div>}

            <div className="flex items-center justify-between gap-4">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-gradient-to-r from-sky-500 to-indigo-500 text-white font-medium px-4 py-2 rounded-lg shadow hover:scale-[1.01] transition-transform"
              >
                {loading ? "Signing in..." : "Sign in"}
              </button>
            </div>
          </form>
          <p className="mt-6 text-xs text-slate-300/80">
            Don't have an account?{" "}
            <a href="/signup" className="text-sky-300 underline">
              Sign up
            </a>
            . Demo: if backend is not available, login will fail — use the
            Signup page to create a user on the local backend.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
