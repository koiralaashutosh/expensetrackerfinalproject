import axios from "axios";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import AppBar from "./AppBar";

interface Item {
  _id: string;
  title: string;
  amount: number;
  date: string;
}

interface DashboardResponse {
  totalIncome: number;
  totalExpense: number;
  balance: number;
  incomes?: Item[];
  expenses?: Item[];
}

const DashboardPage = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("accessToken");
  const displayName = localStorage.getItem("displayName") || "User";

  const [data, setData] = useState<DashboardResponse>({
    totalIncome: 0,
    totalExpense: 0,
    balance: 0,
    incomes: [],
    expenses: [],
  });

  const [historyOpen, setHistoryOpen] = useState(false);

  const logout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("displayName");
    navigate("/login");
  };

  const fetchData = async () => {
    try {
      const response = await axios.get("http://localhost:8000/user/dashboard", {
        headers: { Authorization: "Bearer " + token },
      });

      setData({
        totalIncome: response.data.totalIncome ?? 0,
        totalExpense: response.data.totalExpense ?? 0,
        balance: response.data.balance ?? 0,
        incomes: response.data.incomes ?? [],
        expenses: response.data.expenses ?? [],
      });
    } catch {
      logout();
    }
  };

  useEffect(() => {
    if (!token) logout();
    else fetchData();
  }, []);

  const activity = useMemo(() => {
    const inc = (data.incomes || []).map((x) => ({
      ...x,
      type: "income" as const,
    }));
    const exp = (data.expenses || []).map((x) => ({
      ...x,
      type: "expense" as const,
    }));

    return [...inc, ...exp].sort(
      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
    );
  }, [data.incomes, data.expenses]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-200">
      <AppBar />

      <main className="mx-auto max-w-6xl px-6 py-10">
        <div className="rounded-3xl bg-white p-10 shadow-xl">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
              <p className="mt-2 text-slate-600">
                Hello{" "}
                <span className="font-semibold text-slate-900">
                  {displayName}
                </span>
                , welcome to Kharcha Tracker.
              </p>
            </div>

            <button
              onClick={() => setHistoryOpen(true)}
              className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50"
              title="View activity"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                className="text-slate-700"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12 8v5l3 2"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M21 12a9 9 0 1 1-3.15-6.84"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M21 3v6h-6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Activity
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-3xl border border-slate-100 p-7">
              <div className="text-xs uppercase text-slate-500">
                Total Income
              </div>
              <div className="mt-2 text-3xl font-bold text-emerald-600">
                Rs. {data.totalIncome.toLocaleString()}
              </div>
            </div>

            <div className="rounded-3xl border border-slate-100 p-7">
              <div className="text-xs uppercase text-slate-500">
                Total Expense
              </div>
              <div className="mt-2 text-3xl font-bold text-red-600">
                Rs. {data.totalExpense.toLocaleString()}
              </div>
            </div>

            <div className="rounded-3xl border border-slate-100 p-7">
              <div className="text-xs uppercase text-slate-500">Balance</div>
              <div
                className={`mt-2 text-3xl font-bold ${
                  data.balance >= 0 ? "text-emerald-600" : "text-red-600"
                }`}
              >
                Rs. {data.balance.toLocaleString()}
              </div>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
            <button
              onClick={() => navigate("/income")}
              className="rounded-3xl bg-emerald-600 px-6 py-5 text-lg font-semibold text-white shadow hover:bg-emerald-700"
            >
              Manage Income
            </button>

            <button
              onClick={() => navigate("/expense")}
              className="rounded-3xl bg-red-600 px-6 py-5 text-lg font-semibold text-white shadow hover:bg-red-700"
            >
              Manage Expenses
            </button>
          </div>
        </div>
      </main>

      {historyOpen && (
        <div className="fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-black/30"
            onClick={() => setHistoryOpen(false)}
          />

          <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">
              <div>
                <div className="text-lg font-bold text-slate-900">Activity</div>
                <div className="text-sm text-slate-500">
                  Income and expense entries (past to recent)
                </div>
              </div>
              <button
                onClick={() => setHistoryOpen(false)}
                className="rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Close
              </button>
            </div>

            <div className="px-6 py-5">
              {activity.length === 0 ? (
                <div className="rounded-2xl border border-slate-100 bg-slate-50 px-5 py-4 text-slate-700">
                  No activity yet.
                </div>
              ) : (
                <div className="divide-y divide-slate-100">
                  {activity.slice(0, 50).map((item) => (
                    <div
                      key={`${item.type}-${item._id}`}
                      className="py-4 flex items-center justify-between"
                    >
                      <div>
                        <div className="font-semibold text-slate-900">
                          {item.title}
                        </div>
                        <div className="mt-1 text-xs text-slate-500">
                          {new Date(item.date).toLocaleDateString()} •{" "}
                          {item.type === "income" ? "Income" : "Expense"}
                        </div>
                      </div>

                      <div
                        className={`font-bold ${
                          item.type === "income"
                            ? "text-emerald-600"
                            : "text-red-600"
                        }`}
                      >
                        {item.type === "income" ? "+Rs. " : "-Rs. "}
                        {item.amount}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="border-t border-slate-200 px-6 py-5 flex gap-3">
              <button
                onClick={() => {
                  setHistoryOpen(false);
                  navigate("/income");
                }}
                className="flex-1 rounded-2xl bg-emerald-600 px-4 py-3 font-semibold text-white shadow hover:bg-emerald-700"
              >
                Go to Income
              </button>
              <button
                onClick={() => {
                  setHistoryOpen(false);
                  navigate("/expense");
                }}
                className="flex-1 rounded-2xl bg-red-600 px-4 py-3 font-semibold text-white shadow hover:bg-red-700"
              >
                Go to Expenses
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardPage;
