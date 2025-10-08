import style from "./Header.module.scss";
import { LogoHeader } from "./LogoHeader";
import { SearchLogo } from "./SearchLogo";
import { useState } from "react";
import { MdOutlineClose } from "react-icons/md";
import { RiCloseLargeFill } from "react-icons/ri";
import { RxHamburgerMenu } from "react-icons/rx";

export const Header = () => {
  //инпут поискф Header
  const [visibleSearch, setVisibleSearch] = useState(false);

  //бургер меню
  const [visibleMenu, setVisibleMenu] = useState(false);

  const handleToggleSearch = () => setVisibleSearch((prev) => !prev);
  const handleToggleBurger = () => setVisibleMenu((prev) => !prev);

  return (
    <>
      <header className={style.header}>
        <div className={style.header__wrapper}>
          <LogoHeader />
          <ul
            className={`${style.contact} ${
              visibleMenu ? style["contact-active"] : ""
            }`}
          >
            <li>
              <a href="mailto:info@lead-group.ru">info@lead-group.ru</a>
            </li>
            <li>
              <a href="tel:+74951234567">+7 (495) 123-45-67</a>
            </li>
          </ul>
        </div>
        {visibleSearch ? (
          <div className={style["header__search-block"]}>
            <input type="text" placeholder="Search..." />
            <button onClick={handleToggleSearch}>
              <MdOutlineClose />
            </button>
          </div>
        ) : (
          <button onClick={handleToggleSearch}>
            <SearchLogo />
          </button>
        )}
        <button onClick={handleToggleBurger} className={style.hamburger}>
          {visibleMenu ? <RiCloseLargeFill /> : <RxHamburgerMenu />}
        </button>
      </header>
      <nav
        className={`${style.links} ${visibleMenu ? style["active-links"] : ""}`}
      >
        <ul>
          <li>
            <a href="/">О нас</a>
          </li>
          <li>
            <a href="/">Флот</a>
          </li>
          <li>
            <a href="/">Инвесторам</a>
          </li>
          <li>
            <a href="/">Карьера</a>
          </li>
          <li>
            <a href="/">Пресс-центр</a>
          </li>
          <li>
            <a href="/">Устойчивое развитие</a>
          </li>
          <li>
            <a href="/">Контакты</a>
          </li>
        </ul>
      </nav>
    </>
  );
};
