import { sliderProjectArr } from "./sliderProject";
import { ProjectCard } from "./ProjectCard";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCards } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-cards";
import style from "./Project.module.scss";

export const ProjectSlider = ({ swiperRef }) => {
  return (
    <div className={style.slider}>
      <Swiper
        ref={swiperRef}
        modules={[EffectCards]}
        effect="cards"
        grabCursor={true}
        loop={true}
      >
        {sliderProjectArr.map(({ id, image, title, description }) => (
          <SwiperSlide key={id}>
            <ProjectCard
              image={image}
              title={title}
              description={description}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};
