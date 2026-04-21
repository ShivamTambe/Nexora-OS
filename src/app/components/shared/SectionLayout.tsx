import { Link } from "react-router";
import { ArrowLeft, Home } from "lucide-react";
import { Button } from "../ui/button";

interface SectionLayoutProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export function SectionLayout({ title, subtitle, children }: SectionLayoutProps) {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-50">
        <div className="max-w-[1600px] mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/">
              <Button variant="ghost" size="sm">
                <Home className="size-4 mr-2" />
                Home
              </Button>
            </Link>
            <div className="h-6 w-px bg-slate-200" />
            <div>
              <h1 className="text-xl text-slate-900">{title}</h1>
              {subtitle && <p className="text-sm text-slate-500">{subtitle}</p>}
            </div>
          </div>
          <div className="text-sm text-slate-500">Nexora OS Design System</div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-[1600px] mx-auto px-6 py-8">
        {children}
      </div>
    </div>
  );
}
