import { useEffect } from "react";
import { useCharacters } from "../hooks/useCharacters";

const DetailCharacter = () => {
  const { selectedCharacter, setSelectedCharacter } = useCharacters();

  const closeModal = () => setSelectedCharacter(null);

  useEffect(() => {
    if (!selectedCharacter) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedCharacter(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedCharacter, setSelectedCharacter]);

  if (!selectedCharacter) return null;

  const details = [
    { label: "Estado", value: selectedCharacter.status, bg: "bg-sky-100" },
    { label: "Género", value: selectedCharacter.gender, bg: "bg-indigo-100" },
    {
      label: "Especie",
      value: selectedCharacter.species,
      bg: "bg-emerald-100",
    },
    {
      label: "Origen",
      value: selectedCharacter.origin?.name,
      bg: "bg-amber-100",
    },
    {
      label: "Ubicación",
      value: selectedCharacter.location?.name,
      bg: "bg-orange-100",
    },
  ];

  return (
    <div
      onClick={closeModal}
      className="fixed inset-0 bg-black/75 flex items-center justify-center p-4 z-50"
      role="dialog"
      aria-modal="true"
      aria-label={`Detalles de ${selectedCharacter.name}`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-70 bg-white rounded-xl p-3 flex flex-col gap-3 shadow-xl"
      >
        <button
          type="button"
          onClick={closeModal}
          className="self-end flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-100 hover:bg-red-200 text-red-600 text-xs font-bold cursor-pointer transition"
        >
          <span>CERRAR</span>
          <span aria-hidden="true">✕</span>
        </button>

        <img
          src={selectedCharacter.image}
          alt={selectedCharacter.name}
          className="w-full aspect-square object-cover rounded"
        />

        <h2 className="text-base font-bold text-black text-center">
          {selectedCharacter.name}
        </h2>

        <div className="flex flex-wrap justify-center gap-1.5 text-xs text-black">
          {details.map(({ label, value, bg }) => (
            <span key={label} className={`px-2.5 py-1 rounded-full ${bg}`}>
              <strong>{label}:</strong> {value || "Unknown"}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DetailCharacter;
