import { ArrowRight, ArrowDown } from "lucide-react";

interface FlowArrowProps {
  direction?: "right" | "down";
  label?: string;
  dashed?: boolean;
}

export function FlowArrow({ direction = "right", label, dashed = false }: FlowArrowProps) {
  const Icon = direction === "right" ? ArrowRight : ArrowDown;
  
  return (
    <div className={`flex items-center justify-center ${direction === "down" ? "flex-col py-3" : "px-3"}`}>
      <div className={`flex items-center gap-2 ${direction === "down" ? "flex-col" : ""}`}>
        {label && (
          <span className="text-xs text-slate-500 bg-white px-2 py-1 rounded border whitespace-nowrap">
            {label}
          </span>
        )}
        <Icon className={`size-5 ${dashed ? "text-slate-400" : "text-indigo-500"}`} />
      </div>
    </div>
  );
}
