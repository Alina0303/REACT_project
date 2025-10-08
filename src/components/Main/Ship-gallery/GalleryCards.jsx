import style from "./GaleryShips.module.scss";

export const GalleryCards = ({ cardArrey }) => {
  return (
    <div className={style.wrapper}>
      {cardArrey.map(({ id, image, date, description, title }) => (
        <div key={id} className={style.card}>
          <div className={style.card__image}>
            <img src={image} alt="ship" />
          </div>
          <div className={style.card__block}>
            <p className={style.card__date}>{date}</p>
            <p className={style.card__descr}>{description}</p>
            <p className={style.card__title}>{title}</p>
          </div>
        </div>
      ))}
    </div>
  );
};
