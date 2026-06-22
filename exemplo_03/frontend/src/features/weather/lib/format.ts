export const formatTemperature = (value: number): string => `${Math.round(value)}°`;

export const formatWindSpeed = (value: number): string => `${Math.round(value)} km/h`;

export const formatPercentage = (value: number): string => `${Math.round(value)}%`;

export const formatUvIndex = (value: number): string => `${Math.round(value)}`;

export const formatWeekday = (isoDate: string): string => {
  const date = new Date(`${isoDate}T00:00:00`);
  return date.toLocaleDateString('en-US', { weekday: 'short' });
};

export const isToday = (isoDate: string): boolean => {
  const today = new Date();
  const date = new Date(`${isoDate}T00:00:00`);
  return (
    today.getFullYear() === date.getFullYear() &&
    today.getMonth() === date.getMonth() &&
    today.getDate() === date.getDate()
  );
};
