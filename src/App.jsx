import { useState } from "react";
import StarIcon from "./assets/star.svg";
import CharacterCard from "./components/CharacterCard";
import DetailCharacter from "./components/DetailCharacter";
import Pagination from "./components/Pagination";
import SearchBar from "./components/SearchBar";
import { useCharacters } from "./hooks/useCharacters";

const App = () => {
  const {
    characters,
    favorites,
    loading,
    error,
    page,
    setPage,
    totalPages,
    search,
  } = useCharacters();

  const [showFavorites, setShowFavorites] = useState(false);

  const filteredFavorites = search.trim()
    ? favorites.filter((fav) =>
        fav.name.toLowerCase().includes(search.trim().toLowerCase()),
      )
    : favorites;

  const displayedCharacters = showFavorites ? filteredFavorites : characters;

  const emptyMessage = showFavorites
    ? favorites.length === 0
      ? "Aún no tienes personajes en favoritos."
      : "No se encontraron favoritos con ese nombre."
    : "No se encontraron personajes.";

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-[32px] font-bold text-center text-black">
        Wubba lubba dub dub!
      </h1>
      <p className="text-2xl pt-2 text-center text-black font-bold">
        Base de datos de personajes de Rick y Morty
      </p>

      <div className="flex items-center justify-between pt-6 pb-4 gap-4">
        <SearchBar />

        <button
          type="button"
          onClick={() => setShowFavorites((prev) => !prev)}
          aria-pressed={showFavorites}
          className={`flex items-center gap-3 h-10 p-1 pl-3 rounded-lg cursor-pointer transition ${
            showFavorites
              ? "bg-background-1 ring-1 ring-[#4339F2]"
              : "bg-background-2 hover:bg-background-1"
          }`}
        >
          <span className="text-sm text-black">
            {showFavorites ? "Ver todos" : "Mis favoritos"}
          </span>
          <span className="w-8 h-8 rounded-md bg-[#4339F2] text-white flex items-center justify-center shrink-0">
            <img
              src={StarIcon}
              alt=""
              className="w-5 h-5 brightness-0 invert"
            />
          </span>
        </button>
      </div>

      {!showFavorites && loading && (
        <p className="text-center py-8 text-sub-black">
          Cargando personajes...
        </p>
      )}
      {!showFavorites && error && (
        <p className="text-center text-red-500 py-8">{error}</p>
      )}

      {(showFavorites || (!loading && !error)) &&
        (displayedCharacters.length === 0 ? (
          <div className="bg-background-2 rounded-lg p-8 text-center text-sub-black">
            {emptyMessage}
          </div>
        ) : (
          <div className="bg-background-2 rounded-lg p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {displayedCharacters.map((character) => (
              <CharacterCard key={character.id} character={character} />
            ))}
          </div>
        ))}

      {!showFavorites && !loading && !error && (
        <Pagination
          currentPage={page}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      )}

      <DetailCharacter />
    </div>
  );
};

export default App;
