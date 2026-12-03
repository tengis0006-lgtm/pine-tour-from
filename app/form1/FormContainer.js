"use client";

import { useState } from "react";
import FirstStepCard from "./FirstStepCard";
import SecondStepCard from "./SecondStepCard";
import ThirdStepCard from "./ThirdStepCard";

const INITIAL_DATA = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  age: "",
  city: "",
  goal: "Өөрийн бизнес эхлүүлэх",
};

const STEP_META = {
  1: { title: "Алхам 1 / 3 · Холбоо барих", percent: "w-1/3" },
  2: { title: "Алхам 2 / 3 · Таны тухай", percent: "w-2/3" },
  3: { title: "Алхам 3 / 3 · Шалгах", percent: "w-full" },
};

export default function FormContainer() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState(INITIAL_DATA);
  const [submittedUser, setSubmittedUser] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setErrorMessage("");

    if (step < 3) {
      setStep((prev) => prev + 1);
      return;
    }

    setSubmittedUser({
      ...formData,
      submittedAt: new Date().toISOString(),
    });
  };

  const handleReset = () => {
    setFormData(INITIAL_DATA);
    setSubmittedUser(null);
    setErrorMessage("");
    setStep(1);
  };

  const currentMeta = STEP_META[step];

  return (
    <div className="mx-auto max-w-lg">
      <div className="mb-6">
        <h1 className="flex items-center gap-2 text-2xl font-extrabold tracking-tight text-slate-950">
          <span>🎄</span>
          <span>Pinecone-д бүртгүүлэх</span>
        </h1>
        <p className="mt-1 text-sm text-slate-500">3 алхам · 2 минут</p>
      </div>

      {submittedUser ? (
        <div className="rounded-2xl border border-slate-100 bg-white px-6 py-12 text-center shadow-sm">
          <div className="mb-4 text-5xl">🎉</div>
          <h2 className="text-xl font-extrabold text-slate-950">
            Баярлалаа, {submittedUser.firstName}!
          </h2>
          <button
            type="button"
            onClick={handleReset}
            className="mt-6 cursor-pointer rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-xs font-bold text-slate-800 transition hover:bg-slate-50"
          >
            Дахин бөглөх
          </button>
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm sm:p-7">
          <div className="mb-6">
            <div className="mb-2.5 text-xs font-bold text-slate-600">
              {currentMeta.title}
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className={`h-full rounded-full bg-emerald-600 transition-all duration-300 ${currentMeta.percent}`}
              />
            </div>
          </div>

          {errorMessage && (
            <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
              {errorMessage}
            </div>
          )}

          <form onSubmit={handleFormSubmit}>
            {step === 1 && (
              <FirstStepCard formData={formData} onChange={handleChange} />
            )}

            {step === 2 && (
              <SecondStepCard formData={formData} onChange={handleChange} />
            )}

            {step === 3 && (
              <ThirdStepCard
                formData={formData}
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
                className="cursor-pointer rounded-xl bg-emerald-700 px-5 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-emerald-800"
              >
                {step < 3 ? "Дараах →" : "Илгээх ✓"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
