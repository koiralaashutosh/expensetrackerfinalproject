import axios from "axios";
import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import AppBar from "./AppBar";

const RegisterPage = () => {
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const register = async () => {
    try {
      setLoading(true);

      await axios.post("http://localhost:8000/user/register", {
        name: nameRef.current?.value,
        email: emailRef.current?.value,
        password: passwordRef.current?.value,
      });

      alert("Registered Successfully");
      navigate("/login");
    } catch (e: any) {
      alert(e?.response?.data?.error ?? "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-slate-200">
      <AppBar />

      <main className="mx-auto max-w-6xl px-6 py-12">
        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-10 md:grid-cols-2 md:items-center">
          <section className="rounded-3xl bg-white p-10 shadow-xl">
            <h1 className="text-4xl font-bold tracking-tight text-slate-900">
              Create your <span className="text-emerald-600">account</span>
            </h1>
            <p className="mt-4 text-slate-600">
              Your name will be saved in the database and used to greet you on
              the dashboard.
            </p>

            <div className="mt-8 rounded-2xl border border-slate-100 p-6">
              <div className="text-xs uppercase text-slate-500">Tip</div>
              <div className="mt-1 font-semibold text-slate-900">
                Use a real name you want to see on “Hello …”
              </div>
            </div>

            <div className="mt-6 text-sm text-slate-600">
              Already have an account?{" "}
              <span
                className="cursor-pointer font-semibold text-emerald-700"
                onClick={() => navigate("/login")}
              >
                Login
              </span>
            </div>
          </section>

          <section className="rounded-3xl bg-white p-10 shadow-xl">
            <h2 className="text-2xl font-bold text-slate-900">Register</h2>
            <p className="mt-2 text-slate-500">
              Create an account to start tracking.
            </p>

            <div className="mt-8 space-y-4">
              <div>
                <label className="text-sm font-semibold text-slate-700">
                  Full Name
                </label>
                <input
                  ref={nameRef}
                  placeholder="Your full name"
                  className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-200"
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-700">
                  Email
                </label>
                <input
                  ref={emailRef}
                  placeholder="you@example.com"
                  className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-200"
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-700">
                  Password
                </label>
                <input
                  ref={passwordRef}
                  type="password"
                  placeholder="Create a password"
                  className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-200"
                />
              </div>

              <button
                onClick={register}
                disabled={loading}
                className="mt-2 w-full rounded-2xl bg-emerald-600 px-4 py-3 font-semibold text-white shadow hover:bg-emerald-700 disabled:opacity-60"
              >
                {loading ? "Creating account..." : "Register"}
              </button>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default RegisterPage;
