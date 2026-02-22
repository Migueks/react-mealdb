import { useEffect, useState, useMemo } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import styles from "./RecipeDetail.module.css";
import { getMealById } from "../../services/mealdb";
import useFavorites from "../../hooks/useFavorites";

function getYoutubeId(url) {
  if (!url) return null;
  try {
    const u = new URL(url);

    if (u.hostname.includes("youtu.be")) {
      const id = u.pathname.replace("/", "").trim();
      return id || null;
    }

    const v = u.searchParams.get("v");
    if (v) return v;

    const parts = u.pathname.split("/").filter(Boolean);
    const embedIndex = parts.indexOf("embed");
    if (embedIndex !== -1 && parts[embedIndex + 1]) {
      return parts[embedIndex + 1];
    }

    return null;
  } catch (error) {
    return null;
  }
}

export default function RecipeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { isFavorite, toggleFavorite } = useFavorites();
  const isFav = isFavorite(id);

  useEffect(() => {
    let alive = true;

    async function load() {
      try {
        setLoading(true);
        setError("");

        const data = await getMealById(id);

        if (!alive) return;

        setMeal(data);
      } catch (error) {
        if (!alive) return;

        setError("No se pudo cargar la receta. Inténtelo de nuevo.");
        setMeal(null);
      } finally {
        if (!alive) return;
        setLoading(false);
      }
    }

    if (id) load();
    else {
      setMeal(null);
      setLoading(false);
      setError("ID de receta no válido.");
    }

    return () => {
      alive = false;
    };
  }, [id]);

  const time = useMemo(() => {
    const randomTime = [10, 15, 20, 30, 45, 60];
    const timeIndex = parseInt(id || "0", 10) % randomTime.length;
    return randomTime[timeIndex];
  }, [id]);

  const ingredients = useMemo(() => {
    if (!meal) return [];
    const out = [];

    for (let i = 1; i <= 20; i++) {
      const ing = meal[`strIngredient${i}`];
      const measure = meal[`strMeasure${i}`];

      const name = (ing || "").trim();
      const qty = (measure || "").trim();

      if (!name) continue;
      out.push({ name, qty });
    }

    return out;
  }, [meal]);

  const tags = useMemo(() => {
    const raw = meal?.strTags?.trim();
    if (!raw) return [];
    return raw
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);
  }, [meal]);

  const instructionParagraphs = useMemo(() => {
    const text = (meal?.strInstructions || "").trim();
    if (!text) return [];
    return text
      .split(/\r?\n+/)
      .map((p) => p.trim())
      .filter(Boolean);
  }, [meal]);

  const youtubeId = useMemo(() => getYoutubeId(meal?.strYoutube), [meal]);
  const youtubeEmbed = youtubeId
    ? `https://www.youtube-nocookie.com/embed/${youtubeId}`
    : null;

  const canToggleFav = Boolean(meal?.idMeal);

  return (
    <section className={`container ${styles.wrap}`}>
      <div className={styles.topbar}>
        <button
          type="button"
          className={styles.backBtn}
          onClick={() => navigate(-1)}
        >
          ← Volver
        </button>

        <div className={styles.topbarRight}>
          <Link to="/" className={styles.homeLink}>
            Home
          </Link>

          <button
            type="button"
            className={styles.favBtn}
            onClick={() => canToggleFav && toggleFavorite(meal)}
            disabled={!canToggleFav}
            aria-label={isFav ? "Quitar de favoritos" : "Añadir a favoritos"}
            title={isFav ? "Quitar de favoritos" : "Añadir a favoritos"}
          >
            <img
              src={isFav ? "/svg/favoritos-con.svg" : "/svg/favoritos-sin.svg"}
              alt=""
              className={styles.favIcon}
            />
          </button>
        </div>
      </div>

      {loading && <p className={styles.state}>Cargando receta…</p>}

      {!loading && error && (
        <div className={styles.stateBox}>
          <p className={styles.stateError}>{error}</p>

          <button
            type="button"
            className={styles.retryBtn}
            onClick={() => navigate(0)}
          >
            Reintentar
          </button>
        </div>
      )}

      {!loading && !error && !meal && (
        <div className={styles.stateBox}>
          <p className={styles.stateError}>No se encontró la receta.</p>
          <Link to="/" className={styles.retryBtn}>
            Ir al Home
          </Link>
        </div>
      )}

      {!loading && !error && meal && (
        <>
          <header className={styles.header}>
            <div className={styles.hero}>
              <div className={styles.imageWrap}>
                <img
                  src={meal.strMealThumb}
                  alt={meal.strMeal}
                  className={styles.image}
                  loading="lazy"
                />
              </div>

              <div className={styles.metaCard}>
                <h1 className={styles.title}>{meal.strMeal}</h1>

                <div className={styles.metaRow}>
                  <p className={styles.metaItem}>
                    <span className={styles.metaLabel}>Categoría: </span>
                    {meal.strCategory || "—"}
                  </p>
                  <p className={styles.metaItem}>
                    <span className={styles.metaLabel}>Origen: </span>
                    {meal.strArea || "—"}
                  </p>
                  <p className={styles.metaItem}>
                    <span className={styles.metaLabel}>Tiempo: </span>
                    {time} min
                  </p>
                </div>

                {tags.length > 0 && (
                  <div className={styles.tags}>
                    {tags.map((t) => (
                      <span key={t} className={styles.tag}>
                        {t}
                      </span>
                    ))}
                  </div>
                )}

                <div className={styles.links}>
                  {meal.strSource && (
                    <a
                      className={styles.linkBtn}
                      href={meal.strSource}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Fuente ↗
                    </a>
                  )}

                  {meal.strYoutube && (
                    <a
                      className={styles.linkBtn}
                      href={meal.strYoutube}
                      target="_blank"
                      rel="noreferrer"
                    >
                      YouTube ↗
                    </a>
                  )}
                </div>
              </div>
            </div>
          </header>

          <div className={styles.content}>
            <article className={styles.card}>
              <h2 className={styles.h2}>Ingredientes</h2>

              {ingredients.length === 0 ? (
                <p className={styles.muted}>No hay ingredientes disponibles.</p>
              ) : (
                <ul className={styles.ingredients}>
                  {ingredients.map((it) => (
                    <li
                      key={`${it.name}-${it.qty}`}
                      className={styles.ingredient}
                    >
                      <span className={styles.ingredientName}>{it.name}</span>
                      <span className={styles.ingredientQty}>
                        {it.qty || "—"}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </article>

            <article className={styles.card}>
              <h2 className={styles.h2}>Instrucciones</h2>

              {instructionParagraphs.length === 0 ? (
                <p className={styles.muted}>
                  No hay instrucciones disponibles.
                </p>
              ) : (
                <div className={styles.instructions}>
                  {instructionParagraphs.map((p, idx) => (
                    <p key={idx} className={styles.p}>
                      {p}
                    </p>
                  ))}
                </div>
              )}
            </article>
          </div>

          {youtubeEmbed && (
            <section
              className={styles.videoCard}
              aria-label="Vídeo de la receta"
            >
              <h2 className={styles.h2}>Vídeo</h2>

              <div className={styles.videoWrap}>
                <iframe
                  className={styles.iframe}
                  src={youtubeEmbed}
                  title={`Vídeo: ${meal.strMeal}`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </section>
          )}
        </>
      )}
    </section>
  );
}
