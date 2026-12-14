const API_URL = "https://rickandmortyapi.com/api/character";

export async function getCharacters({ page = 1, name = "", signal } = {}) {
  const params = new URLSearchParams({ page });

  if (name.trim()) {
    params.append("name", name.trim());
  }

  const response = await fetch(`${API_URL}?${params.toString()}`, { signal });

  if (response.status === 404) {
    return {
      info: { count: 0, pages: 0, next: null, prev: null },
      results: [],
    };
  }

  if (!response.ok) {
    throw new Error(`Error al obtener personajes: ${response.status}`);
  }

  return response.json();
}
