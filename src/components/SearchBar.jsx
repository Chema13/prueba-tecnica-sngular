import { useEffect, useState } from "react";
import SearchIcon from "../assets/search-normal.svg";
import { useCharacters } from "../hooks/useCharacters";

const SearchBar = () => {
  const { search, handleSearch } = useCharacters();
  const [query, setQuery] = useState(search);
  const [isFocused, setIsFocused] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (query !== search) {
        handleSearch(query);
      }
    }, 350);

    return () => clearTimeout(timer);
  }, [query, search, handleSearch]);

  return (
    <div className="group relative flex items-center w-50 h-9.75">
      <img
        src={SearchIcon}
        alt=""
        className="w-4 h-4 absolute left-3 pointer-events-none group-focus-within:hidden"
      />
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        placeholder={isFocused ? "Empieza a escribir" : "Buscar..."}
        aria-label="Buscar personajes por nombre"
        className="w-full h-full pl-9 pr-3 rounded-lg bg-background-2 border border-transparent text-sm text-black placeholder:text-placeholder focus:bg-white focus:border-primary focus:outline-none transition-all"
      />
    </div>
  );
};

export default SearchBar;
