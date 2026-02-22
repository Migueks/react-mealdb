import styles from "./CategoryChips.module.css";

export default function CategoryChips({
  categories,
  selected,
  onSelect,
  getLabel,
}) {
  return (
    <section className={styles.section}>
      <h2 className={styles.title}>Categorías</h2>
      <div className={styles.row}>
        {categories?.map((cat) => {
          const name = cat.strCategory;
          const active = selected === name;

          return (
            <button
              key={cat.idCategory}
              type="button"
              className={active ? styles.chipActive : styles.chip}
              onClick={() => onSelect(name)}
            >
              <div className={styles.iconWrap}>
                <img
                  className={styles.icon}
                  src={cat.strCategoryThumb}
                  alt={name}
                  loading="lazy"
                />
              </div>
              <span className={styles.label}>
                {getLabel ? getLabel(name) : name}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
