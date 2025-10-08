import style from "./Flot.module.scss";
import { Button } from "../About/Button";

export const FlotCard = ({ id, img, title, t1, t2, t3, t4 }) => {
  return (
    <div className={style["flot-wrapper"]}>
      <div className={style.flot}>
        <div className={style.flot__content}>
          <Button>Устойчивое развитие</Button>
          <h2>{title}</h2>
          <ul className={style.flot__descr}>
            <li>{t1}</li>
            <li>{t2}</li>
            <li>{t3}</li>
            <li>{t4}</li>
          </ul>
        </div>
        <div className={style.flot__img}>
          <img src={img} alt={`flot-${id}`} />
        </div>
      </div>
    </div>
  );
};
