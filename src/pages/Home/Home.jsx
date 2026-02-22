import { useEffect, useMemo, useState } from "react";
import styles from "./Home.module.css";

import CategoryChips from "../../components/meals/CategoryChips/CategoryChips";
import MealGrid from "../../components/meals/MealGrid/MealGrid";
import Pagination from "../../components/common/Pagination/Pagination";
import Newsletter from "../../components/common/Newsletter/Newsletter";

import useDebounce from "../../hooks/useDebounce";

import {
  getCategories,
  getMealsByCategory,
  getMealsByFirstLetter,
  searchMealsByName,
} from "../../services/mealdb";

export default function Home() {
  const CATEGORY_ES = {
    Breakfast: "Desayuno",
    Vegan: "Vegano",
    Dessert: "Postres",
    Seafood: "Mariscos",
    Chicken: "Pollo",
    Pasta: "Pasta",
  };

  const PAGE_SIZE = 6;

  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 400);

  const [page, setPage] = useState(1);

  const featuredCategories = useMemo(() => {
    const wanted = [
      "Breakfast",
      "Vegan",
      "Dessert",
      "Seafood",
      "Chicken",
      "Pasta",
    ];
    const map = new Map(categories.map((c) => [c.strCategory, c]));
    return wanted.map((name) => map.get(name)).filter(Boolean);
  }, [categories]);

  const displayCategories = useMemo(() => {
    return featuredCategories.length
      ? featuredCategories
      : categories.slice(0, 6);
  }, [featuredCategories, categories]);

  useEffect(() => {
    let alive = true;

    async function load() {
      try {
        setError("");
        const cats = await getCategories();
        if (!alive) return;
        setCategories(cats || []);
      } catch (error) {
        if (!alive) return;
        setError("No se pudieron cargar las categorías.");
      }
    }
    load();
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    let alive = true;

    setPage(1);

    async function loadMeals() {
      try {
        setLoading(true);
        setError("");

        const q = debouncedQuery.trim();

        let list = [];

        if (selectedCategory) {
          list = await getMealsByCategory(selectedCategory);
          if (list && q) {
            const qLower = q.toLowerCase();
            list = list.filter((m) =>
              m.strMeal?.toLowerCase().includes(qLower),
            );
          }
        } else if (q) {
          list = await searchMealsByName(q);
        } else {
          list = await getMealsByFirstLetter("a");
        }

        if (!alive) return;
        setMeals(list || []);
      } catch (error) {
        if (!alive) return;
        setError("No se pudieron cargar las recetas.");
        setMeals([]);
      } finally {
        if (!alive) return;
        setLoading(false);
      }
    }

    loadMeals();
    return () => {
      alive = false;
    };
  }, [selectedCategory, debouncedQuery]);

  const totalPages = useMemo(() => {
    return Math.max(1, Math.ceil(meals.length / PAGE_SIZE));
  }, [meals.length]);

  const pagedMeals = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return (meals || []).slice(start, start + PAGE_SIZE);
  }, [meals, page]);

  return (
    <div>
      <section className={styles.mainContainer}>
        <div className={styles.titles}>
          <h1 className={styles.title}>Las mejores recetas en casa</h1>
          <p className={styles.introduction}>
            Descubre el placer de cocinar platos deliciosos con ingredientes
            frescos y fáciles de encontrar. Tu viaje culinario empieza aquí.
          </p>
        </div>
        <img
          src="/image/comida.webp"
          alt="Plato de alitas de pollo con salsa picante"
          className={styles.mainImage}
        />
        <img
          src="/image/comida2.webp"
          alt="Plato de tacos con verduras por encima"
          className={styles.secondaryImage}
        />
      </section>

      <section className="container">
        <CategoryChips
          categories={displayCategories}
          selected={selectedCategory}
          onSelect={setSelectedCategory}
          getLabel={(name) => CATEGORY_ES[name] ?? name}
        />

        <div className={styles.searchRow}>
          <input
            className={styles.searchInput}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar receta..."
            aria-label="Buscar receta"
          />
          <button
            type="button"
            className={styles.searchBtn}
            onClick={() => setQuery(query.trim())}
          >
            Buscar
          </button>
        </div>

        {error && <p>{error}</p>}
        {loading && <p className={styles.loading}>Buscando recetas...</p>}

        {!error && (
          <>
            <div className={styles.transit}>
              <MealGrid meals={pagedMeals} />
            </div>

            <Pagination
              page={page}
              totalPages={totalPages}
              onPageChange={setPage}
            />
          </>
        )}
      </section>
      <Newsletter />
    </div>
  );
}
