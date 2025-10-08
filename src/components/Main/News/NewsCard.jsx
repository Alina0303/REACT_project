import style from "./News.module.scss";
import { Button } from "../About/Button";

export const NewsCard = ({ news }) => {
  return (
    <div className={style["news-card"]}>
      {news.map(({ title, description, date, bg }) => (
        <div className={style["news-wrapper"]} key={bg}>
          <div className={style["image-overlay"]} />
          <div
            style={{
              background: `url(${bg})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
            className={style["image-background"]}
          />
          <Button className={style["news-button"]}>{date}</Button>
          <div className={style["news-title-block"]}>
            <p className={style.title}>{title}</p>
            <p className={style.description}>{description}</p>
          </div>
        </div>
      ))}
    </div>
  );
};
