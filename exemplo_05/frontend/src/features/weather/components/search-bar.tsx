import { useState, type FormEvent } from "react";
import { Loader2, Search } from "lucide-react";

interface SearchBarProps {
  onSearch: (city: string) => void;
  isLoading: boolean;
}

const SearchBar = ({ onSearch, isLoading }: SearchBarProps) => {
  const [city, setCity] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSearch(city);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <label htmlFor="city-search" className="sr-only">
        Cidade
      </label>
      <div className="flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 backdrop-blur-md ring-1 ring-white/25 focus-within:ring-white/60 transition">
        <Search className="size-5 text-white/80" aria-hidden="true" />
        <input
          id="city-search"
          type="text"
          value={city}
          onChange={(event) => setCity(event.target.value)}
          placeholder="Buscar cidade..."
          autoComplete="off"
          className="w-full bg-transparent text-white placeholder:text-white/60 outline-none text-base"
        />
        <button
          type="submit"
          disabled={isLoading}
          className="flex items-center justify-center rounded-full bg-white/90 px-4 py-1.5 text-sm font-semibold text-slate-900 hover:bg-white disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer transition-colors"
        >
          {isLoading ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : "Buscar"}
        </button>
      </div>
    </form>
  );
};

export default SearchBar;
