import { Card } from "../ui/card";
import { LucideIcon } from "lucide-react";

interface FlowCardProps {
  title: string;
  icon?: LucideIcon;
  color?: string;
  small?: boolean;
  children?: React.ReactNode;
}

export function FlowCard({ title, icon: Icon, color = "bg-indigo-500", small = false, children }: FlowCardProps) {
  return (
    <Card className={`${small ? "p-3" : "p-4"} border-2 hover:shadow-lg transition-shadow`}>
      {Icon && (
        <div className={`${color} ${small ? "w-8 h-8 mb-2" : "w-10 h-10 mb-3"} rounded-lg flex items-center justify-center`}>
          <Icon className={`${small ? "size-4" : "size-5"} text-white`} />
        </div>
      )}
      <h3 className={`${small ? "text-sm" : "text-base"} text-slate-900`}>{title}</h3>
      {children}
    </Card>
  );
}
