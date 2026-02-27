import AppBar from "./AppBar";

const ContactPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-200">
      <AppBar />

      <main className="mx-auto max-w-6xl px-6 py-12">
        <div className="rounded-3xl bg-white p-10 shadow-xl">
          <h1 className="text-3xl font-bold text-slate-900">Contact</h1>
          <p className="mt-4 text-slate-600">
            Dummy contact details for Kharcha Track.
          </p>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-100 p-6">
              <div className="text-xs uppercase text-slate-500">Email</div>
              <div className="mt-1 font-semibold text-slate-900">
                support@kharchatrack.example
              </div>
            </div>
            <div className="rounded-2xl border border-slate-100 p-6">
              <div className="text-xs uppercase text-slate-500">Phone</div>
              <div className="mt-1 font-semibold text-slate-900">
                +977-9840265528
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ContactPage;
