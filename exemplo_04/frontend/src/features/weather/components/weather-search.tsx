import { useState, type FormEvent } from 'react';
import { Search } from 'lucide-react';

interface WeatherSearchProps {
  isLoading: boolean;
  onSearch: (city: string) => void;
}

const WeatherSearch = ({ isLoading, onSearch }: WeatherSearchProps) => {
  const [city, setCity] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSearch(city);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md">
      <div className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-xl">
        <Search className="h-5 w-5 shrink-0 text-white/70" aria-hidden />
        <input
          type="text"
          value={city}
          onChange={(event) => setCity(event.target.value)}
          placeholder="Buscar cidade"
          aria-label="Buscar cidade"
          className="w-full bg-transparent text-white placeholder:text-white/60 focus:outline-none"
        />
        <button
          type="submit"
          disabled={isLoading}
          className="rounded-full bg-white/20 px-4 py-1 text-sm font-medium text-white transition-colors hover:bg-white/30 disabled:opacity-50"
        >
          {isLoading ? '...' : 'Buscar'}
        </button>
      </div>
    </form>
  );
};

export default WeatherSearch;
