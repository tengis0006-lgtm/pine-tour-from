const GOALS = [
  { id: "programmer", icon: "💼", label: "Програмист болох" },
  { id: "business", icon: "🚀", label: "Өөрийн бизнес эхлүүлэх" },
  { id: "hobby", icon: "🎮", label: "Сонирхлоороо" },
];

export default function SecondStepCard({ formData, onChange }) {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="age"
            className="mb-1.5 block text-xs font-semibold text-slate-800"
          >
            Нас
          </label>
          <input
            id="age"
            type="number"
            min={5}
            max={120}
            required
            placeholder="17"
            value={formData.age}
            onChange={(e) => onChange("age", e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="city"
            className="mb-1.5 block text-xs font-semibold text-slate-800"
          >
            Хот
          </label>
          <input
            id="city"
            type="text"
            required
            placeholder="Улаанбаатар"
            value={formData.city}
            onChange={(e) => onChange("city", e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none"
          />
        </div>
      </div>

      <div>
        <div className="mb-2 text-xs font-semibold text-slate-800">Зорилго</div>
        <div className="space-y-3">
          {GOALS.map((item) => {
            const selected = formData.goal === item.label;
            return (
              <label
                key={item.id}
                className={`flex cursor-pointer items-center gap-3.5 rounded-xl border px-4 py-3.5 transition ${
                  selected
                    ? "border-emerald-600 bg-emerald-50/40 ring-1 ring-emerald-600"
                    : "border-slate-200 bg-white hover:border-slate-300"
                }`}
              >
                <input
                  type="radio"
                  name="goal"
                  required
                  checked={selected}
                  onChange={() => onChange("goal", item.label)}
                  className="h-4 w-4 accent-emerald-600"
                />
                <span className="text-base leading-none">{item.icon}</span>
                <span className="text-sm font-medium text-slate-800">
                  {item.label}
                </span>
              </label>
            );
          })}
        </div>
      </div>
    </div>
  );
}
