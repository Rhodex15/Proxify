import { useState } from "react";
import Icon from "../components/ui/Icon";
import { cn } from "../lib/cn";

const steps = ["Basics", "Details", "Photos", "Review"];

export default function CreateListing() {
  const [step, setStep] = useState(1); // 0-indexed step position
  const [form, setForm] = useState({ title: "", description: "", rent: "", availableFrom: "" });

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  return (
    <div className="max-w-3xl mx-auto px-margin-mobile md:px-margin-desktop py-8 md:py-16">
      {/* Progress indicator */}
      <div className="mb-12">
        <div className="flex items-center justify-between relative">
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-surface-variant rounded-full" />
          <div
            className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-primary rounded-full transition-all duration-500"
            style={{ width: `${(step / (steps.length - 1)) * 100}%` }}
          />
          {steps.map((label, i) => (
            <div key={label} className="relative z-10 flex flex-col items-center">
              <div
                className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center font-label-lg text-label-lg",
                  i < step && "bg-primary text-on-primary",
                  i === step && "bg-primary text-on-primary ring-4 ring-primary/20",
                  i > step && "bg-surface text-on-surface-variant border border-outline-variant"
                )}
              >
                {i < step ? <Icon name="check" size={16} /> : i + 1}
              </div>
              <span className={cn("mt-2 font-label-sm text-label-sm", i === step ? "text-primary font-bold" : "text-on-surface-variant")}>
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-8">
        <h1 className="font-display text-display-lg text-on-surface mb-2">Describe your place</h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant">Add the essential details to make your listing stand out.</p>
      </div>

      <div className="flex flex-col gap-6 bg-surface-container-lowest p-6 md:p-8 rounded-xl border border-outline-variant">
        <Field label="Listing Title">
          <input
            value={form.title}
            onChange={update("title")}
            placeholder="e.g. Sunny Room in Downtown Apartment"
            className="w-full h-12 px-4 rounded-lg border border-outline-variant bg-surface text-on-surface font-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
          />
        </Field>

        <Field label="Description">
          <textarea
            value={form.description}
            onChange={update("description")}
            rows={5}
            placeholder="Describe the room, amenities, and vibe..."
            className="w-full p-4 rounded-lg border border-outline-variant bg-surface text-on-surface font-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none resize-none"
          />
        </Field>

        <div className="grid grid-cols-2 gap-4">
          <Field label="Monthly Rent (₦)">
            <input
              type="number"
              value={form.rent}
              onChange={update("rent")}
              placeholder="0"
              className="w-full h-12 px-4 rounded-lg border border-outline-variant bg-surface text-on-surface font-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
            />
          </Field>
          <Field label="Available From">
            <input
              type="date"
              value={form.availableFrom}
              onChange={update("availableFrom")}
              className="w-full h-12 px-4 rounded-lg border border-outline-variant bg-surface text-on-surface font-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
            />
          </Field>
        </div>
      </div>

      <div className="mt-8 flex justify-between items-center pt-6 border-t border-outline-variant">
        <button
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          disabled={step === 0}
          className="h-12 px-6 rounded-lg font-label-lg text-label-lg text-primary border border-primary hover:bg-primary/5 transition-colors disabled:opacity-40"
        >
          Back
        </button>
        <button
          onClick={() => setStep((s) => Math.min(steps.length - 1, s + 1))}
          className="h-12 px-8 rounded-lg font-label-lg text-label-lg bg-sunset-orange text-on-primary hover:opacity-90 transition-opacity shadow-md"
        >
          {step === steps.length - 1 ? "Publish Listing" : "Continue"}
        </button>
      </div>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div className="flex flex-col gap-2">
      <label className="font-label-lg text-label-lg text-on-surface">{label}</label>
      {children}
    </div>
  );
}
