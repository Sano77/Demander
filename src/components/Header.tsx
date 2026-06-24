import { PROPERTY } from "@/lib/property";
import { Building2, Sparkles } from "lucide-react";

export function Header() {
  return (
    <header className="flex items-center justify-between mb-6">
      <div className="flex items-center gap-3">
        <div className="size-10 rounded-xl bg-brand-500/20 border border-brand-500/30 grid place-items-center">
          <Building2 className="size-5 text-brand-500" />
        </div>
        <div>
          <h1 className="text-xl font-semibold tracking-tight">Demander</h1>
          <div className="text-xs text-white/50">
            {PROPERTY.name} · {PROPERTY.address}
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <span className="pill pill-violet">
          <Sparkles className="size-3" /> AI pricing pilot
        </span>
        <span className="pill pill-blue">{PROPERTY.units} units</span>
      </div>
    </header>
  );
}
