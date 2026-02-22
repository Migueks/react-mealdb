# 🍽️ Recetario React — TheMealDB

Aplicación web de recetas construida con **React + Vite**. Permite explorar recetas por categoría, buscar, ver el detalle de cada receta, guardar favoritos y contactar mediante un formulario validado.

## ✨ Funcionalidades

- Listado de recetas por **categorías** (API pública).
- **Búsqueda** con debounce para evitar peticiones innecesarias.
- **Detalle de receta** con información completa y (si existe) vídeo de YouTube embebido.
- **Favoritos** persistentes con `useContext` + `localStorage`.
- Página de **Contacto** con `react-hook-form` (validaciones) y mensaje visual “Enviado ✅”.
- Diseño **FULL responsive**.

## 🧱 Tecnologías

- React + Vite
- React Router DOM
- CSS Modules
- react-hook-form
- TheMealDB API

## 📁 Estructura del proyecto

```txt
src/
  components/
    common/        # Newsletter, UI reutilizable
    layout/        # Navbar, Footer
    meals/         # MealCard, MealGrid, Pagination...
  context/
    favorites/     # FavoritesContext + Provider
  hooks/           # useDebounce, useLocalStorageState, useFavorites...
  pages/
    Home/
    RecipeDetail/
    Favorites/
    Contact/
  services/
    mealdb.js      # funciones de acceso a API
  App.jsx
  main.jsx
```

## ▶️ Cómo ejecutar el proyecto

1. Instala dependencias:

```bash
npm install
```

2. Arranca en desarrollo:

```bash
npm run dev
```

3. Build de producción:

```bash
npm run build
```

4. Previsualizar build:

```bash
npm run preview
```

## 🔌 API (TheMealDB)

La aplicación consume la API pública **TheMealDB** a través de `src/services/mealdb.js`.

Operaciones típicas usadas:

- **Categorías**: obtener listado de categorías para filtrar.
- **Recetas por categoría**: listar recetas según la categoría seleccionada.
- **Búsqueda**: buscar recetas por nombre (con debounce para optimizar).
- **Detalle**: obtener la información completa de una receta por su `id`.

> Documentación oficial: https://www.themealdb.com/api.php

### Ejemplo de flujo de datos (alto nivel)

1. Home:
   - `useEffect` carga categorías iniciales.
   - Al seleccionar categoría o escribir en el buscador, se actualiza el listado de recetas.
2. RecipeDetail:
   - `useEffect` carga la receta por `id` desde la URL (`/receta/:id`).

## 🧠 Gestión de estado (States)

Ejemplos de estados usados con intención:

- `loading` / `error` para controlar carga y errores en peticiones.
- `categories`, `meals`, `selectedCategory`, `query` para la lógica de Home.
- `toast` (success/error) en Contact para feedback visual del envío.
- `favorites` globales mediante Context.

## 📎 Hooks personalizados

En `src/hooks/`:

- `useDebounce`: evita disparar peticiones en cada pulsación en el buscador.
- `useLocalStorageState`: persistencia simple en `localStorage`.
- `useFavorites` (si lo incluyes): acceso cómodo a la lógica de favoritos.

## 🌟 Favoritos (Context + Persistencia)

- `FavoritesContext` expone el estado global de favoritos y funciones para:
  - añadir / quitar favoritos
  - comprobar si una receta está en favoritos
- Persistencia en `localStorage` para conservar los favoritos tras recargar.

## 🧭 Rutas (react-router-dom)

Rutas disponibles:

- `/` → Home (listado y búsqueda)
- `/receta/:id` → Detalle de receta
- `/favoritos` → Listado de favoritos
- `/contacto` → Formulario de contacto

## ♻️ Componentes reutilizables

Ejemplos:

- `MealCard`: tarjeta de receta reutilizable en listados.
- `MealGrid`: grid/listado reutilizable.
- `Pagination` (si aplica): paginación reutilizable.
- `Navbar` / `Footer`: layout común en todas las páginas.
- `Newsletter`: bloque reutilizable de suscripción.

## 🚀 Optimización / buenas prácticas

- Debounce en búsqueda para reducir llamadas a la API.
- Separación clara por capas: `pages` (pantallas) / `components` (UI) / `services` (API) / `context` (estado global).
- CSS Modules para aislar estilos y evitar colisiones.

## ✅ Autor

Miguel López-Herrero López
