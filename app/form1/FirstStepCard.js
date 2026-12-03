export default function FirstStepCard({ formData, onChange }) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="firstName"
            className="mb-1.5 block text-xs font-semibold text-slate-800"
          >
            Нэр
          </label>
          <input
            id="firstName"
            type="text"
            required
            placeholder="Бат"
            value={formData.firstName}
            onChange={(e) => onChange("firstName", e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="lastName"
            className="mb-1.5 block text-xs font-semibold text-slate-800"
          >
            Овог
          </label>
          <input
            id="lastName"
            type="text"
            required
            placeholder="Дорж"
            value={formData.lastName}
            onChange={(e) => onChange("lastName", e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="email"
          className="mb-1.5 block text-xs font-semibold text-slate-800"
        >
          Имэйл
        </label>
        <input
          id="email"
          type="email"
          required
          placeholder="bat@gmail.com"
          value={formData.email}
          onChange={(e) => onChange("email", e.target.value)}
          className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="phone"
          className="mb-1.5 block text-xs font-semibold text-slate-800"
        >
          Утас
        </label>
        <input
          id="phone"
          type="tel"
          required
          placeholder="99112233"
          value={formData.phone}
          onChange={(e) => onChange("phone", e.target.value)}
          className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none"
        />
      </div>
    </div>
  );
}
