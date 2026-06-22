import type { LucideIcon } from 'lucide-react';

interface MetricCardProps {
  icon: LucideIcon;
  label: string;
  value: string;
  hint?: string;
}

const MetricCard = ({ icon: Icon, label, value, hint }: MetricCardProps) => (
  <div className="rounded-2xl bg-white/15 p-4 backdrop-blur-xl ring-1 ring-white/15">
    <div className="flex items-center gap-2 text-white/70">
      <Icon className="h-4 w-4" strokeWidth={1.5} />
      <span className="text-xs font-medium uppercase tracking-wide">{label}</span>
    </div>
    <p className="mt-2 text-2xl font-semibold text-white">{value}</p>
    {hint ? <p className="mt-1 text-xs text-white/60">{hint}</p> : null}
  </div>
);

export default MetricCard;
