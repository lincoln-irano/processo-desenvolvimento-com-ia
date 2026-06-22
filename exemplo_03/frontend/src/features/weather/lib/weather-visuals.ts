interface GradientVariant {
  day: string;
  night: string;
}

const GRADIENTS: Record<string, GradientVariant> = {
  clear: {
    day: 'from-sky-400 via-sky-500 to-blue-600',
    night: 'from-slate-900 via-indigo-950 to-blue-950',
  },
  'partly-cloudy': {
    day: 'from-sky-400 via-blue-400 to-slate-500',
    night: 'from-slate-900 via-slate-800 to-indigo-950',
  },
  cloudy: {
    day: 'from-slate-400 via-slate-500 to-slate-600',
    night: 'from-slate-800 via-slate-900 to-slate-950',
  },
  fog: {
    day: 'from-slate-300 via-slate-400 to-slate-500',
    night: 'from-slate-700 via-slate-800 to-slate-900',
  },
  drizzle: {
    day: 'from-slate-400 via-cyan-600 to-blue-700',
    night: 'from-slate-800 via-cyan-950 to-blue-950',
  },
  rain: {
    day: 'from-slate-500 via-blue-700 to-blue-900',
    night: 'from-slate-900 via-blue-950 to-slate-950',
  },
  snow: {
    day: 'from-sky-200 via-slate-300 to-slate-400',
    night: 'from-slate-700 via-slate-600 to-slate-800',
  },
  thunderstorm: {
    day: 'from-slate-700 via-indigo-800 to-slate-900',
    night: 'from-slate-950 via-indigo-950 to-black',
  },
  unknown: {
    day: 'from-slate-400 via-slate-500 to-slate-700',
    night: 'from-slate-800 via-slate-900 to-slate-950',
  },
};

export const getBackgroundGradient = (icon: string, isDay: boolean): string => {
  const variant = GRADIENTS[icon] ?? GRADIENTS.unknown;
  return isDay ? variant.day : variant.night;
};
