import AppBar from "./AppBar";

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-slate-100">
      <AppBar />

      <main className="mx-auto max-w-6xl px-6 py-12">
        <div className="rounded-3xl bg-white p-10 shadow-xl">
          <h1 className="text-3xl font-bold text-slate-900">About</h1>
          <p className="mt-4 text-slate-600">
            Kharcha Track is a simple expense tracker built to keep your
            finances readable: log income, log expenses, and see your balance
            clearly.
          </p>

          <div className="mt-8 rounded-2xl border border-slate-100 p-6">
            <div className="text-xs uppercase text-slate-500">CEO</div>
            <div className="mt-1 font-semibold text-slate-900">
              Ashutosh Koirala
            </div>
            <div className="mt-2 text-sm text-slate-600">
              Dummy profile details for demonstration purposes.
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AboutPage;
