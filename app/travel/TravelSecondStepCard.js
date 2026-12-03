export default function TravelSecondStepCard({ booking, onChange }) {
  return (
    <div className="space-y-4">
      <div>
        <label
          htmlFor="fullName"
          className="mb-1.5 block text-xs font-semibold text-slate-700"
        >
          Овог нэр
        </label>
        <input
          id="fullName"
          type="text"
          required
          placeholder="Дорж Бат"
          value={booking.fullName}
          onChange={(e) => onChange("fullName", e.target.value)}
          className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="phone"
          className="mb-1.5 block text-xs font-semibold text-slate-700"
        >
          Утас
        </label>
        <input
          id="phone"
          type="tel"
          required
          placeholder="99112233"
          value={booking.phone}
          onChange={(e) => onChange("phone", e.target.value)}
          className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="peopleCount"
          className="mb-1.5 block text-xs font-semibold text-slate-700"
        >
          Хүний тоо
        </label>
        <input
          id="peopleCount"
          type="number"
          min={1}
          max={50}
          required
          value={booking.peopleCount}
          onChange={(e) =>
            onChange("peopleCount", Math.max(1, Number(e.target.value) || 1))
          }
          className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="passportFile"
          className="mb-1.5 block text-xs font-semibold text-slate-700"
        >
          Паспортын зураг
        </label>
        <input
          id="passportFile"
          type="file"
          accept="image/*"
          onChange={(e) => {
            const file = e.target.files?.[0] || null;
            onChange("passportFileName", file ? file.name : "");
          }}
          className="block w-full text-xs text-slate-600 file:mr-3 file:cursor-pointer file:rounded-md file:border file:border-slate-300 file:bg-slate-50 file:px-3 file:py-1.5 file:text-xs file:font-medium file:text-slate-700 hover:file:bg-slate-100"
        />
      </div>
    </div>
  );
}
