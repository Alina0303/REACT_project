import { useState } from "react";
import { Button } from "../About/Button";
import style from "./Footer.module.scss";
import logo from "../../../assets/img/logo.svg";

const Content = ({ title, a1, a2, a3, a4, a5, a6 }) => {
  const [state, newState] = useState(true);
  return (
    <div className={style.content}>
      <Button onClick={() => newState((prev) => !prev)}>{title}</Button>
      {state ? (
        <div className={style.content}>
          <a href="#">{a1}</a>
          <a href="#">{a2}</a>
          <a href="#">{a3}</a>
          <a href="#">{a4}</a>
          <a href="#">{a5}</a>
          <a href="#">{a6}</a>
        </div>
      ) : (
        <p>Пусто...</p>
      )}
    </div>
  );
};

export const Footer = () => {
  return (
    <div className={style.footer}>
      <div className={style.footer__logo}>
        <img src={logo} alt="logo" />
      </div>
      <div className={style.footer__block}>
        <Content
          title={"О компании"}
          a1={"Профиль компании"}
          a2={"История"}
          a3={"Совет директоров"}
          a4={"Контакты"}
        />
        <Content
          title={"флот"}
          a1={"Виды деятельности"}
          a2={"Устойчивое развитие"}
          a3={"Безопасность и качество"}
          a4={"Защита окружающей среды"}
          a5={"Социальная ответственность"}
        />
        <Content
          title={"Инвесторам"}
          a1={"Акции"}
          a2={"Отчеты и результаты"}
          a3={"Раскрытие информации"}
          a4={"Корпоративное управление"}
          a5={"Аналитики"}
          a6={"Контакты для инвесторов"}
        />
        <div className={style.footer__contacts}>
          <p>191186, Санкт-Петербург, Невский переулок, д. 3, офис 10-25</p>
          <p>125047, Москва, Покровская площадь, д.3, к. 5,стр 1</p>
          <a href="tel:74951234567">+7 (495) 123-45-67</a>
          <a href="mailto:info@lead-group.ru">info@lead-group.ru</a>
        </div>
      </div>
    </div>
  );
};
