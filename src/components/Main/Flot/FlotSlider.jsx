import { FlotCard } from "./FlotCard";
import { flotArr } from "./flot";
import style from "./Flot.module.scss";
import { Swiper, SwiperSlide } from "swiper/react";
import { IoIosArrowBack } from "react-icons/io";
import { IoIosArrowForward } from "react-icons/io";
import { EffectFlip } from "swiper/modules";
import { Navigation } from "swiper/modules";
import { Button } from "../About/Button";
import "swiper/css";
import "swiper/css/effect-flip";

export const FlotSlider = () => {
  return (
    <div className={style.slider}>
      <Button className={style.slider__prev}>
        <IoIosArrowBack />
      </Button>
      <Swiper
        className={style.swiper}
        modules={[EffectFlip, Navigation]}
        effect="flip"
        grabCursor={true}
        loop={true}
        navigation={{
          nextEl: `.${style.slider__next}`,
          prevEl: `.${style.slider__prev}`,
        }}
      >
        {flotArr.map(({ id, img, title, t1, t2, t3, t4 }) => (
          <SwiperSlide key={id}>
            <FlotCard
              id={id}
              img={img}
              title={title}
              t1={t1}
              t2={t2}
              t3={t3}
              t4={t4}
            />
          </SwiperSlide>
        ))}
      </Swiper>
      <Button className={style.slider__next}>
        <IoIosArrowForward />
      </Button>
    </div>
  );
};
