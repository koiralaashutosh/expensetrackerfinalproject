import axios from "axios";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import AppBar from "./AppBar";

interface Income {
  _id: string;
  title: string;
  amount: number;
  date: string;
}

const IncomePage = () => {
  const navigate = useNavigate();

  const [incomes, setIncomes] = useState<Income[]>([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("accessToken");

    if (!token) {
      navigate("/login", { replace: true });
      return;
    }

    axios
      .get("http://localhost:8000/user/income", {
        headers: { Authorization: "Bearer " + token },
      })
      .then((res) => {
        setIncomes(res.data || []);
      })
      .catch(() => {
        setError("Unable to load income data.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [navigate]);

  const sortedIncomes = useMemo(() => {
    return [...incomes].sort(
      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
    );
  }, [incomes]);

  const totalIncome = useMemo(() => {
    return incomes.reduce((acc, curr) => acc + (curr.amount || 0), 0);
  }, [incomes]);

  const refresh = async () => {
    const token = localStorage.getItem("accessToken");
    if (!token) return;

    const res = await axios.get("http://localhost:8000/user/income", {
      headers: { Authorization: "Bearer " + token },
    });
    setIncomes(res.data || []);
  };

  const addIncome = async () => {
    const token = localStorage.getItem("accessToken");
    if (!token) return;

    if (!title.trim() || !amount.trim()) return;

    try {
      await axios.post(
        "http://localhost:8000/user/income",
        { title, amount: Number(amount), ...(date ? { date } : {}) },
        { headers: { Authorization: "Bearer " + token } },
      );

      await refresh();
      setTitle("");
      setAmount("");
      setDate("");
      setError("");
    } catch {
      setError("Unable to add income.");
    }
  };

  const deleteIncome = async (id: string) => {
    const token = localStorage.getItem("accessToken");
    if (!token) return;

    try {
      await axios.delete(`http://localhost:8000/user/income/${id}`, {
        headers: { Authorization: "Bearer " + token },
      });

      await refresh();
      setError("");
    } catch {
      setError("Unable to delete income.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-200">
      <AppBar />

      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              Income Management
            </h1>
            <p className="mt-2 text-slate-600">
              Entries are shown from past to recent.
            </p>
          </div>

          <button
            className="rounded-2xl bg-slate-800 px-5 py-3 text-sm font-semibold text-white shadow hover:bg-slate-900"
            onClick={() => navigate("/dashboard")}
          >
            Back
          </button>
        </div>

        {error && (
          <div className="mb-6 rounded-2xl border border-red-100 bg-red-50 px-5 py-4 text-red-700">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 mb-6">
          <div className="rounded-3xl bg-white p-8 shadow-xl">
            <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Total Income
            </div>
            <div className="mt-3 text-4xl font-bold text-emerald-600">
              Rs. {totalIncome.toLocaleString()}
            </div>
            <div className="mt-2 text-sm text-slate-500">
              Based on {incomes.length} record(s)
            </div>
          </div>

          <div className="rounded-3xl bg-white p-8 shadow-xl lg:col-span-2">
            <h3 className="text-lg font-bold text-slate-900">Add Income</h3>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-4">
              <input
                className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-200"
                placeholder="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />

              <input
                className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-200"
                type="number"
                placeholder="Amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />

              <input
                className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-200"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />

              <button
                className="rounded-2xl bg-emerald-600 px-4 py-3 font-semibold text-white shadow hover:bg-emerald-700"
                onClick={addIncome}
              >
                Add
              </button>
            </div>
          </div>
        </div>

        <div className="rounded-3xl bg-white p-8 shadow-xl">
          <h3 className="text-lg font-bold text-slate-900">Income Records</h3>

          <div className="mt-6">
            {loading ? (
              <div className="text-slate-600">Loading...</div>
            ) : sortedIncomes.length === 0 ? (
              <div className="rounded-2xl border border-slate-100 bg-slate-50 px-5 py-4 text-slate-700">
                No income records yet.
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {sortedIncomes.map((item) => (
                  <div
                    key={item._id}
                    className="flex items-center justify-between py-4"
                  >
                    <div>
                      <div className="font-semibold text-slate-900">
                        {item.title}
                      </div>
                      <div className="text-xs text-slate-500 mt-1">
                        {new Date(item.date).toLocaleDateString()}
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="font-bold text-emerald-600">
                        +Rs. {item.amount}
                      </div>
                      <button
                        onClick={() => deleteIncome(item._id)}
                        className="rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default IncomePage;
