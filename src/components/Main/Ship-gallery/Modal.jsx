import { Button } from "../About/Button";
import style from "./GaleryShips.module.scss";
import { IoMdClose } from "react-icons/io";

export const Modal = ({
  modalVisible,
  setModalVisible,
  img,
  setImg,
  descr,
  setDescr,
  title,
  setTitle,
  addCardHandler,
  handleRandomCard,
}) => {
  return (
    <>
      <div
        onClick={() => setModalVisible((prev) => !prev)}
        className={style["modal-overlay"]}
      />
      <div className={style.modal}>
        <Button
          onClick={() => setModalVisible((prev) => !prev)}
          className={style.modal__close}
        >
          <IoMdClose />
        </Button>
        <h2>Внесите свою карточку</h2>
        <p>Добавте свою карточку, чтобы открыть мир новых возможновтей.</p>
        <div className={style.modal__block}>
          <div className={style.modal__wrap}>
            <span>изображение</span>
            <input
              value={img}
              onChange={(e) => setImg(e.target.value)}
              type="url"
              placeholder="https://"
            />
          </div>
          <div className={style.modal__wrap}>
            <span>Описание</span>
            <input
              value={descr}
              onChange={(e) => setDescr(e.target.value)}
              type="text"
              placeholder="Описание"
            />
          </div>
          <div className={style.modal__wrap}>
            <span>Заголовок</span>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              type="text"
              placeholder="Заголовок"
            />
          </div>
        </div>
        <div className={style.buttons}>
          <Button onClick={addCardHandler} className={style.buttons__btn1}>
            Добавить карточку
          </Button>
          <Button
            onClick={() => setModalVisible((prev) => !prev)}
            className={style.buttons__btn2}
          >
            Отмена
          </Button>
          <Button onClick={handleRandomCard} className={style.buttons__btn3}>
            Случайная карточка
          </Button>
        </div>
      </div>
    </>
  );
};
