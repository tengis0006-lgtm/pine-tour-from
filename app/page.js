import Link from "next/link";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="mb-6 text-3xl font-bold tracking-tight text-slate-900 text-blue-400">
        Хичээл 32 · Multi-step form
      </h1>

      <div className="flex flex-col gap-4">
        <Link
          href="/form1"
          className="block rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:border-slate-300 hover:bg-slate-50"
        >
          <div className="mb-1 text-lg font-bold text-slate-900">
            📝 Pinecone-д бүртгүүлэх
          </div>
          <div className="text-sm text-slate-500">Багшийн demo</div>
        </Link>

        <Link
          href="/travel"
          className="block rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:border-slate-300 hover:bg-slate-50"
        >
          <div className="mb-1 text-lg font-bold text-slate-900">
            ✈️ PineTour захиалга
          </div>
          <div className="text-sm text-slate-500">
            Сурагчдын даалгаврын хариу
          </div>
        </Link>
      </div>
    </main>
  );
}
