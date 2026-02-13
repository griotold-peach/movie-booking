import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: string;
  sub?: string;
}

export function StatCard({ icon: Icon, label, value, sub }: StatCardProps) {
  return (
    <div className="bg-bg-card border border-border rounded-2xl p-5 transition-colors duration-200 hover:border-secondary">
      <div className="flex items-center gap-3 mb-3">
        <div className="p-2 bg-secondary/50 rounded-xl">
          <Icon size={20} className="text-cta" />
        </div>
        <span className="text-sm text-text-muted">{label}</span>
      </div>
      <p className="font-heading text-2xl text-text">{value}</p>
      {sub && <p className="text-xs text-text-muted mt-1">{sub}</p>}
    </div>
  );
}
