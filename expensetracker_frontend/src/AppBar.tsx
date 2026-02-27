import { useNavigate } from "react-router-dom";

const AppBar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("accessToken");

  const logout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("displayName");
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <div
          className="flex cursor-pointer items-center gap-3 select-none"
          onClick={() => navigate(token ? "/dashboard" : "/login")}
        >
          <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-indigo-600 to-emerald-500 shadow-md" />
          <div className="leading-tight">
            <div className="text-lg font-bold text-slate-900">
              Kharcha Track
            </div>
            <div className="text-xs text-slate-500">
              Clean expense tracking, minus the nonsense.
            </div>
          </div>
        </div>

        {!token ? (
          <nav className="flex items-center gap-2">
            <button
              onClick={() => navigate("/login")}
              className="rounded-xl px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              Home
            </button>
            <button
              onClick={() => navigate("/about")}
              className="rounded-xl px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              About
            </button>
            <button
              onClick={() => navigate("/contact")}
              className="rounded-xl px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              Contact
            </button>
          </nav>
        ) : (
          <button
            onClick={logout}
            className="rounded-xl bg-red-500 px-5 py-2 text-sm font-semibold text-white shadow hover:bg-red-600"
          >
            Log Out
          </button>
        )}
      </div>
    </header>
  );
};

export default AppBar;
