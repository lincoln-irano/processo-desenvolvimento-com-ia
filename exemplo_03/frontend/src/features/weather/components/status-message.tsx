import { CloudOff, Loader2, Search } from 'lucide-react';

type StatusVariant = 'idle' | 'loading' | 'error';

interface StatusMessageProps {
  variant: StatusVariant;
  message?: string;
}

const CONTENT: Record<StatusVariant, { title: string; description: string }> = {
  idle: {
    title: 'Search for a city',
    description: 'Type a city name above to see its current weather and 7-day forecast.',
  },
  loading: {
    title: 'Loading weather…',
    description: 'Fetching the latest conditions for your city.',
  },
  error: {
    title: 'Unable to load weather',
    description: 'Please try again.',
  },
};

const StatusMessage = ({ variant, message }: StatusMessageProps) => {
  const content = CONTENT[variant];

  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl bg-white/10 px-6 py-12 text-center text-white backdrop-blur-xl ring-1 ring-white/15">
      {variant === 'loading' ? <Loader2 className="h-10 w-10 animate-spin" strokeWidth={1.5} /> : null}
      {variant === 'idle' ? <Search className="h-10 w-10 text-white/70" strokeWidth={1.5} /> : null}
      {variant === 'error' ? <CloudOff className="h-10 w-10 text-white/70" strokeWidth={1.5} /> : null}
      <h2 className="text-lg font-semibold">{content.title}</h2>
      <p className="max-w-sm text-sm text-white/70">{message ?? content.description}</p>
    </div>
  );
};

export default StatusMessage;
