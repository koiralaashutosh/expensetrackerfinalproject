import axios from "axios";
import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import AppBar from "./AppBar";

const LoginPage = () => {
  const navigate = useNavigate();
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const [loading, setLoading] = useState(false);

  const login = async () => {
    try {
      setLoading(true);

      const response = await axios.post("http://localhost:8000/user/login", {
        email: emailRef.current?.value,
        password: passwordRef.current?.value,
      });

      if (response?.data?.accessToken) {
        localStorage.setItem("accessToken", response.data.accessToken);
        if (response.data.name)
          localStorage.setItem("displayName", response.data.name);
        navigate("/dashboard");
      }
    } catch (e: any) {
      alert(e?.response?.data?.error ?? "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-200">
      <AppBar />

      <main className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 py-12 md:grid-cols-2 md:items-center">
        <section className="rounded-3xl bg-white p-10 shadow-xl">
          <h1 className="text-4xl font-bold tracking-tight text-slate-900">
            Welcome to <span className="text-indigo-600">Kharcha Track</span>
          </h1>
          <p className="mt-4 text-slate-600">
            Track income and expenses in a clean dashboard. No clutter, no
            confusion.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-4">
            <div className="rounded-2xl border border-slate-100 p-5">
              <div className="text-xs uppercase text-slate-500">Feature</div>
              <div className="mt-1 font-semibold text-slate-900">
                Income & Expense Logs
              </div>
            </div>
            <div className="rounded-2xl border border-slate-100 p-5">
              <div className="text-xs uppercase text-slate-500">Feature</div>
              <div className="mt-1 font-semibold text-slate-900">
                Instant Balance
              </div>
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-slate-100 p-6">
            <div className="text-xs uppercase text-slate-500">CEO</div>
            <div className="mt-1 font-semibold text-slate-900">
              Ashutosh Koirala
            </div>
            <div className="mt-2 text-sm text-slate-600">
              Dummy profile details for presentation purposes.
            </div>
          </div>
        </section>

        <section className="rounded-3xl bg-white p-10 shadow-xl">
          <h2 className="text-2xl font-bold text-slate-900">Login</h2>
          <p className="mt-2 text-slate-500">
            Enter your credentials to continue.
          </p>

          <div className="mt-8 space-y-4">
            <div>
              <label className="text-sm font-semibold text-slate-700">
                Email
              </label>
              <input
                ref={emailRef}
                type="email"
                placeholder="you@example.com"
                className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-200"
              />
            </div>

            <div>
              <label className="text-sm font-semibold text-slate-700">
                Password
              </label>
              <input
                ref={passwordRef}
                type="password"
                placeholder="••••••••"
                className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-200"
              />
            </div>

            <button
              onClick={login}
              disabled={loading}
              className="mt-2 w-full rounded-2xl bg-indigo-600 px-4 py-3 font-semibold text-white shadow hover:bg-indigo-700 disabled:opacity-60"
            >
              {loading ? "Logging in..." : "Login"}
            </button>

            <div className="text-center text-sm text-slate-600">
              Don’t have an account?{" "}
              <span
                className="cursor-pointer font-semibold text-indigo-700"
                onClick={() => navigate("/register")}
              >
                Register
              </span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default LoginPage;
