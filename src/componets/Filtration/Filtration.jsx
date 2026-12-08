
import css from "./Filtration.module.css";

export function Filtration({
  onAllFiltration,
  onToyFiltration,
  onBookFiltration,
  onMerchFiltration,
  onTicketFiltration,
  activeFilter,
}) {
  return (
    <div className={css.filterBox}>
      <button
        className={`${css.button} ${activeFilter === "all" ? css.active : ""}`}
        onClick={onAllFiltration}
      >
        Всі товари
      </button>

      <button
        className={`${css.button} ${activeFilter === "toy" ? css.active : ""}`}
        onClick={onToyFiltration}
      >
        Іграшки
      </button>

      <button
        className={`${css.button} ${activeFilter === "book" ? css.active : ""}`}
        onClick={onBookFiltration}
      >
        Книги та комікси
      </button>

      <button
        className={`${css.button} ${activeFilter === "merch" ? css.active : ""}`}
        onClick={onMerchFiltration}
      >
        Одяг та сувеніри
      </button>

      <button
        className={`${css.button} ${activeFilter === "ticket" ? css.active : ""}`}
        onClick={onTicketFiltration}
      >
        Квитки та події
      </button>
    </div>
  );
}
