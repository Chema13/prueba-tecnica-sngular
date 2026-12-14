import { useState, useEffect } from "react";
import { getCharacters } from "../services/api";
import { CharacterContext } from "./characterContextObject";

export function CharacterProvider({ children }) {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const [selectedCharacter, setSelectedCharacter] = useState(null);

  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("favorites");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchCharacters() {
      setLoading(true);
      setError(null);
      try {
        const data = await getCharacters({
          page,
          name: search,
          signal: controller.signal,
        });
        setCharacters(data.results);
        setTotalPages(data.info.pages);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    }

    fetchCharacters();
    return () => controller.abort();
  }, [page, search]);

  function toggleFavorite(character) {
    setFavorites((prev) => {
      const exists = prev.some((fav) => fav.id === character.id);
      return exists
        ? prev.filter((fav) => fav.id !== character.id)
        : [...prev, character];
    });
  }

  function isFavorite(id) {
    return favorites.some((fav) => fav.id === id);
  }

  function handleSearch(value) {
    setSearch(value);
    setPage(1);
  }

  return (
    <CharacterContext.Provider
      value={{
        characters,
        loading,
        error,
        page,
        setPage,
        totalPages,
        search,
        handleSearch,
        favorites,
        toggleFavorite,
        isFavorite,
        selectedCharacter,
        setSelectedCharacter,
      }}
    >
      {children}
    </CharacterContext.Provider>
  );
}
