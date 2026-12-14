import StarRegularIcon from "../assets/Property 1=Regular.svg";
import StarredIcon from "../assets/Property 1=Starred.svg";
import { useCharacters } from "../hooks/useCharacters";

const CharacterCard = ({ character }) => {
  const { isFavorite, toggleFavorite, setSelectedCharacter } = useCharacters();
  const favorite = isFavorite(character.id);

  return (
    <article
      onClick={() => setSelectedCharacter(character)}
      className="flex flex-col gap-2.5 p-2.5 bg-white rounded-lg border border-stroke shadow-sm cursor-pointer transition hover:shadow-md"
    >
      <img
        src={character.image}
        alt={character.name}
        className="w-full aspect-square object-cover rounded"
      />
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-bold text-black truncate">
          {character.name}
        </p>
        <button
          type="button"
          aria-label={favorite ? "Quitar de favoritos" : "Añadir a favoritos"}
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(character);
          }}
          className="w-7 h-7 rounded-full bg-background-2 hover:bg-background-1 flex items-center justify-center shrink-0 cursor-pointer transition"
        >
          <img
            src={favorite ? StarredIcon : StarRegularIcon}
            alt=""
            className="w-4 h-4"
          />
        </button>
      </div>
    </article>
  );
};

export default CharacterCard;
