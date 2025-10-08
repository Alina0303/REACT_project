import style from "./Slider.module.scss";
import { Button } from "../About/Button";
import { IoIosArrowBack } from "react-icons/io";
import { IoIosArrowForward } from "react-icons/io";
import { useState } from "react";

export const Slider = ({ onChangeSlide, prev, next }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const slides = [0, 1, 2, 3, 4];

  const nextSlide = () => {
    const newIndex = (currentIndex + 1) % slides.length;
    setCurrentIndex(newIndex);
    onChangeSlide(newIndex);
  };
  const prevSlide = () => {
    const newIndex = (currentIndex - 1 + slides.length) % slides.length;
    setCurrentIndex(newIndex);
    onChangeSlide(newIndex);
  };
  return (
    <div className={style["slider-buttons"]}>
      <Button className={next} onClick={nextSlide}>
        <IoIosArrowBack />
      </Button>
      <Button className={prev} onClick={prevSlide}>
        <IoIosArrowForward />
      </Button>
    </div>
  );
};
