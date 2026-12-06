
import css from "./Filtration.module.css";

export function Filtration({
  onAllFiltration,
  onToyFiltration,
  onBookFiltration,
  onMerchFiltration,
  onTicketFiltration,
}) {
  return (
    <div className={css.filterBox}>
      <button className={css.button} onClick={onAllFiltration}>
        Всі товари
      </button>

      <button className={css.button} onClick={onToyFiltration}>
        Іграшки
      </button>

      <button className={css.button} onClick={onBookFiltration}>
        Книги та комікси
      </button>

      <button className={css.button} onClick={onMerchFiltration}>
        Одяг та сувеніри
      </button>

      <button className={css.button} onClick={onTicketFiltration}>
        Квитки та події
      </button>
    </div>
  );
}
