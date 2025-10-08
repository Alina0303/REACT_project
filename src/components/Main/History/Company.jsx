import style from "./History.module.scss";
import logo from "../../../assets/img/history.png";
import { Button } from "../About/Button";
import { useState } from "react";
import { Info } from "./Info";

export const Company = ({ history }) => {
  const [activeButton, setActiveButton] = useState(1);

  const handleActive = (id) => setActiveButton(id);
  return (
    <div className={style.company}>
      <div className={style.company__history}>
        <h2>История компании</h2>
        {history.map(({ id, title, description }) =>
          activeButton === id ? (
            <div key={id} className={style.company__info}>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          ) : null
        )}
      </div>
      <div className={style.company__wrap}>
        <div className={style.company__images}>
          <img src={logo} alt="history" />
          {history.map(({ id }) => (
            <Button
              key={id}
              className={`${style[`btn${id}`]} ${
                activeButton === id ? style.active : style["not-active"]
              }`}
              onClick={() => handleActive(id)}
            >
              <span></span>
            </Button>
          ))}
        </div>
        <Info
          id={"1"}
          title={"Lorem ipsum dolor sit amet consectetur adipisicing."}
        />
        <Info id={"2"} title={"Lorem ipsum dolor sit amet."} />
        <Info
          id={"3"}
          title={"Lorem ipsum dolor sit, amet consectetur adipisicing elit."}
        />
        <Info id={"4"} title={"Lorem ipsum dolor sit amet consectetur."} />
      </div>
    </div>
  );
};
