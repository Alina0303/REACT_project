import style from "./News.module.scss";
import { NewsHeader } from "./NewsHeader";
import { NewsCard } from "./NewsCard";
import { newArr } from "./news.js";
import { useState } from "react";

export const News = () => {
  const displayNews = newArr.slice(0, 4);
  const [news, setNews] = useState(displayNews);
  return (
    <section className={style.news}>
      <NewsHeader
        setNews={setNews}
        news={news}
        title="Новости"
        btnText="Все новости"
      />
      <NewsCard news={news} />
    </section>
  );
};
