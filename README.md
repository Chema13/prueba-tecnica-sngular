# Rick and Morty - Catálogo de Personajes

Prueba técnica en react. Consulta de personajes de la Rick and Morty API, ver información detallada y gestionar una lista de favoritos.

## Tecnologías

- **React 19** + **Vite**
- **Tailwind CSS v4**
- **Context API** + `localStorage` para estado global y persistencia de favoritos

## Funcionalidades

- **Listado de personajes**: muestra 20 personajes por página con paginación completa.
- **Buscador en tiempo real**: filtrado por nombre.
- **Modal de detalles**: al hacer clic en cualquier tarjeta muestra estado, género, especie, origen y ubicación.
- **Mis favoritos**: sección independiente para ver los personajes guardados, abrir su detalle, filtrarlos por nombre y eliminarlos. Los favoritos persisten en `localStorage`.

## Cómo ejecutar el proyecto

```bash
# 1. Clonar el repositorio
git clone https://github.com/Chema13/prueba-tecnica-sngular.git
cd prueba-tecnica

# 2. Instalar dependencias
pnpm install

# 3. Iniciar servidor de desarrollo
pnpm run dev
```

## Estructura principal

```text
src/
├── assets/          # Iconos SVG exportados de Figma
├── components/      # CharacterCard, DetailCharacter, SearchBar, Pagination
├── context/         # CharacterProvider y CharacterContext
├── hooks/           # Hook useCharacters
└── services/        # Cliente de la API (api.js)
```
