"use client";

import { useState } from "react";
import { TOURS } from "./Tours";
import TravelFirstStepCard from "./TravelFirstStepCard";
import TravelSecondStepCard from "./TravelSecondStepCard";
import TravelThirdStepCard from "./TravelThirdStepCard";

const INITIAL_BOOKING = {
  tourId: TOURS[0].id,
  departureDate: "",
  fullName: "",
  phone: "",
  peopleCount: 1,
  passportFileName: "",
};

const STEPS = [
  { id: 1, label: "1. Аялал" },
  { id: 2, label: "2. Аялагч" },
  { id: 3, label: "3. Баталгаажуулах" },
];

export default function TravelFormContainer() {
  const [step, setStep] = useState(1);
  const [confirmed, setConfirmed] = useState(false);
  const [booking, setBooking] = useState(INITIAL_BOOKING);

  const selectedTour =
    TOURS.find((item) => item.id === booking.tourId) || TOURS[0];

  const handleChange = (field, value) => {
    setBooking((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (step < 3) {
      setStep((prev) => prev + 1);
    } else {
      setConfirmed(true);
    }
  };

  const handleReset = () => {
    setBooking(INITIAL_BOOKING);
    setStep(1);
    setConfirmed(false);
  };

  return (
    <div className="mx-auto max-w-xl">
      <div className="mb-6">
        <h1 className="flex items-center gap-2.5 text-2xl font-extrabold tracking-tight text-slate-950">
          <span>✈️</span>
          <span>PineTour захиалга</span>
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Аяллаа сонгоод 3 алхамаар захиал
        </p>
      </div>

      {confirmed ? (
        <div className="rounded-2xl border border-slate-100 bg-white px-6 py-12 text-center shadow-sm">
          <div className="mb-4 text-4xl">{selectedTour.icon}</div>
          <h2 className="text-xl font-extrabold text-slate-950">
            Захиалга баталгаажлаа!
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            {booking.fullName}, {booking.departureDate}-нд {selectedTour.name}{" "}
            руу аялна.
          </p>

          <button
            type="button"
            onClick={handleReset}
            className="mt-6 cursor-pointer rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-xs font-bold text-slate-800 transition hover:bg-slate-50"
          >
            Шинэ захиалга
          </button>
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm sm:p-7">
          {/* Progress bar + 3 алхам */}
          <div className="mb-6 grid grid-cols-3 gap-3">
            {STEPS.map((s) => {
              const activeOrDone = step >= s.id;
              const isCurrent = step === s.id;
              return (
                <div key={s.id}>
                  <div
                    className={`h-1.5 w-full rounded-full transition-colors ${
                      activeOrDone ? "bg-blue-500" : "bg-slate-200"
                    }`}
                  />
                  <div
                    className={`mt-2 text-xs ${
                      isCurrent
                        ? "font-bold text-slate-900"
                        : "font-medium text-slate-400"
                    }`}
                  >
                    {s.label}
                  </div>
                </div>
              );
            })}
          </div>

          <form onSubmit={handleSubmit}>
            {step === 1 && (
              <TravelFirstStepCard booking={booking} onChange={handleChange} />
            )}

            {step === 2 && (
              <TravelSecondStepCard booking={booking} onChange={handleChange} />
            )}

            {step === 3 && (
              <TravelThirdStepCard
                booking={booking}
                tour={selectedTour}
                onGoToStep={(targetStep) => setStep(targetStep)}
              />
            )}

            <div
              className={`mt-7 flex items-center ${
                step > 1 ? "justify-between" : "justify-end"
              }`}
            >
              {step > 1 && (
                <button
                  type="button"
                  onClick={() => setStep((prev) => Math.max(1, prev - 1))}
                  className="cursor-pointer rounded-xl px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
                >
                  ← Буцах
                </button>
              )}

              <button
                type="submit"
                className="cursor-pointer rounded-xl bg-blue-500 px-5 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-blue-600"
              >
                {step < 3 ? "Дараах →" : "Захиалах ✓"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
