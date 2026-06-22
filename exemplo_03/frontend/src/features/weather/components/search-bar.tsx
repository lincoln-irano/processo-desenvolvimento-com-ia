import { useState } from 'react';
import { Search } from 'lucide-react';

interface SearchBarProps {
  onSearch: (city: string) => void;
  isLoading: boolean;
}

const SearchBar = ({ onSearch, isLoading }: SearchBarProps) => {
  const [value, setValue] = useState('');

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSearch(value);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="flex items-center gap-2 rounded-2xl bg-white/15 px-4 py-3 backdrop-blur-xl ring-1 ring-white/20 focus-within:ring-white/40 transition">
        <Search className="h-5 w-5 text-white/70" />
        <input
          type="text"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="Search for a city"
          aria-label="City name"
          className="flex-1 bg-transparent text-white placeholder:text-white/60 outline-none"
        />
        <button
          type="submit"
          disabled={isLoading}
          className="rounded-xl bg-white/20 px-4 py-1.5 text-sm font-medium text-white hover:bg-white/30 disabled:opacity-50 transition"
        >
          {isLoading ? 'Searching…' : 'Search'}
        </button>
      </div>
    </form>
  );
};

export default SearchBar;
