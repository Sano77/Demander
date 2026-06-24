"use client";
import { useState } from "react";
import { ShieldCheck, Wand2 } from "lucide-react";

export function AiOverride() {
  const [autoApply, setAutoApply] = useState(false);
  const [maxIncrease, setMaxIncrease] = useState(35);
  const [maxDecrease, setMaxDecrease] = useState(20);
  return (
    <div className="card">
      <div className="card-title"><Wand2 className="size-3.5" /> AI pricing autopilot</div>
      <div className="space-y-4">
        <label className="flex items-center justify-between gap-3">
          <div>
            <div className="text-sm font-medium">Auto-apply recommendations</div>
            <div className="text-xs text-white/50">When ON, prices push to Booking/Airbnb/PMS within bounds.</div>
          </div>
          <button
            onClick={() => setAutoApply((v) => !v)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${autoApply ? "bg-emerald-500" : "bg-white/10"}`}
          >
            <span className={`inline-block h-5 w-5 transform rounded-full bg-white transition ${autoApply ? "translate-x-5" : "translate-x-0.5"}`} />
          </button>
        </label>
        <Slider label="Max increase vs base" value={maxIncrease} onChange={setMaxIncrease} suffix="%" />
        <Slider label="Max decrease vs base" value={maxDecrease} onChange={setMaxDecrease} suffix="%" />
        <div className="flex items-start gap-2 text-xs text-white/60 bg-white/[0.03] rounded-lg p-3 border border-white/5">
          <ShieldCheck className="size-4 text-emerald-300 shrink-0 mt-0.5" />
          Human approval is required for any single-night change &gt;25% until 30 days of A/B data is collected.
        </div>
      </div>
    </div>
  );
}

function Slider({ label, value, onChange, suffix }: { label: string; value: number; onChange: (v: number) => void; suffix: string }) {
  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span>{label}</span>
        <span className="font-semibold text-brand-500">{value}{suffix}</span>
      </div>
      <input type="range" min={0} max={60} value={value} onChange={(e) => onChange(Number(e.target.value))} className="w-full accent-brand-500" />
    </div>
  );
}
