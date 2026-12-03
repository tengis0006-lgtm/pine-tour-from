import { formatMNT } from "./Tours";

export default function TravelThirdStepCard({ booking, tour, onGoToStep }) {
  const totalPrice = (tour?.price || 0) * (booking.peopleCount || 1);

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-slate-200 bg-white p-4">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-700">Аялал</span>
          <button
            type="button"
            onClick={() => onGoToStep(1)}
            className="cursor-pointer text-xs font-medium text-blue-600 hover:underline"
          >
            Засах
          </button>
        </div>
        <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
          <span>{tour?.icon}</span>
          <span>{tour?.name}</span>
        </div>
        <div className="mt-1 text-xs text-slate-500">
          Явах өдөр: {booking.departureDate || "—"}
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-4">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-700">Аялагч</span>
          <button
            type="button"
            onClick={() => onGoToStep(2)}
            className="cursor-pointer text-xs font-medium text-blue-600 hover:underline"
          >
            Засах
          </button>
        </div>
        <div className="text-xs font-semibold uppercase tracking-wide text-slate-800">
          {booking.fullName || "—"} · {booking.phone || "—"}
        </div>
        <div className="mt-1 text-xs text-slate-500">
          {booking.peopleCount} хүн
        </div>
      </div>

      <div className="flex items-center justify-between rounded-xl bg-sky-50/70 px-4 py-3.5">
        <span className="text-xs font-medium text-slate-700">
          {formatMNT(tour?.price)} × {booking.peopleCount}
        </span>
        <span className="text-base font-extrabold text-slate-900">
          {formatMNT(totalPrice)}
        </span>
      </div>
    </div>
  );
}
