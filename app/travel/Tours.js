export const TOURS = [
  {
    id: "khuvsgul",
    name: "Хөвсгөл нуур",
    duration: "5 хоног",
    price: 450000,
    icon: "🏔️",
  },
  {
    id: "terkhiin-tsagaan",
    name: "Тэрхийн цагаан нуур",
    duration: "4 хоног",
    price: 380000,
    icon: "🌋",
  },
  {
    id: "khongor",
    name: "Хонгорын элс",
    duration: "6 хоног",
    price: 520000,
    icon: "🐪",
  },
];

export function formatMNT(amount) {
  return `${Number(amount || 0).toLocaleString("en-US")}₮`;
}

export default function Tours({ selectedTourId, onSelectTour }) {
  return (
    <div className="flex flex-col gap-3">
      {TOURS.map((tour) => {
        const isSelected = selectedTourId === tour.id;
        return (
          <label
            key={tour.id}
            className={`flex cursor-pointer items-center gap-4 rounded-xl border px-4 py-3.5 transition ${
              isSelected
                ? "border-blue-500 bg-blue-50/40 ring-1 ring-blue-500"
                : "border-slate-200 bg-white hover:border-slate-300"
            }`}
          >
            <input
              type="radio"
              name="tour"
              checked={isSelected}
              onChange={() => onSelectTour(tour)}
              className="h-4 w-4 accent-blue-600"
            />
            <span className="text-2xl leading-none">{tour.icon}</span>
            <div className="flex flex-col">
              <span className="text-sm font-bold text-slate-900">
                {tour.name}
              </span>
              <span className="text-xs text-slate-500">
                {tour.duration} · {formatMNT(tour.price)}
              </span>
            </div>
          </label>
        );
      })}
    </div>
  );
}
