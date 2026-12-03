const GOAL_ICONS = {
  "Програмист болох": "💼",
  "Өөрийн бизнес эхлүүлэх": "🚀",
  Сонирхлоороо: "🎮",
};

export default function ThirdStepCard({ formData, onGoToStep }) {
  const fullName = `${formData.firstName} ${formData.lastName}`.trim() || "—";
  const goalIcon = GOAL_ICONS[formData.goal] || "🚀";

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-slate-200 bg-white p-4">
        <div className="text-sm font-bold text-slate-900">{fullName}</div>
        <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
          <span>✉️ {formData.email || "—"}</span>
          <span>·</span>
          <span>📞 {formData.phone || "—"}</span>
        </div>
        <button
          type="button"
          onClick={() => onGoToStep(1)}
          className="mt-2.5 cursor-pointer text-xs font-semibold text-emerald-700 hover:underline"
        >
          Засах
        </button>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-4">
        <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
          <span>{goalIcon}</span>
          <span>{formData.goal || "—"}</span>
        </div>
        <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
          <span>🎂 {formData.age ? `${formData.age} нас` : "—"}</span>
          <span>·</span>
          <span>📍 {formData.city || "—"}</span>
        </div>
        <button
          type="button"
          onClick={() => onGoToStep(2)}
          className="mt-2.5 cursor-pointer text-xs font-semibold text-emerald-700 hover:underline"
        >
          Засах
        </button>
      </div>
    </div>
  );
}
