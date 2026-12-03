import Tours, { TOURS } from "./Tours";

export default function TravelFirstStepCard({ booking, onChange }) {
  const handleSelectTour = (tour) => {
    onChange("tourId", tour.id);
  };

  return (
    <div className="space-y-5">
      <div>
        <div className="mb-2 text-xs font-semibold text-slate-700">Аялал</div>
        <Tours
          selectedTourId={booking.tourId || TOURS[0].id}
          onSelectTour={handleSelectTour}
        />
      </div>

      <div>
        <label
          htmlFor="departureDate"
          className="mb-1.5 block text-xs font-semibold text-slate-700"
        >
          Явах өдөр
        </label>
        <input
          id="departureDate"
          type="date"
          required
          placeholder="yyyy.mm.dd"
          value={booking.departureDate}
          onChange={(e) => onChange("departureDate", e.target.value)}
          className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none"
        />
      </div>
    </div>
  );
}
