import "./assets/styles/main.scss";
import { Background } from "./Background";
import { Container } from "./Container";
import { Wrapper } from "./components/Main/History/Wrapper.jsx";
import { Header } from "./components/Header/Header";
import { About } from "./components/Main/About/About";
import { Slider } from "./components/Main/Slider/Slider";
import { useState, useRef } from "react";
import { v4 as randomId } from "uuid";
import { News } from "./components/Main/News/News.jsx";
import { Company } from "./components/Main/History/Company.jsx";
import { historyShip } from "./components/Main/History/history.js";
import { GalleryHeader } from "./components/Main/Ship-gallery/GalleryHeader.jsx";
import { GalleryCards } from "./components/Main/Ship-gallery/GalleryCards.jsx";
import { galleryArr } from "./components/Main/Ship-gallery/galleryArr.js";
import { ProjectWrapper } from "./components/Main/Slider-project/ProjectWrapper.jsx";
import { HeaderProject } from "./components/Main/Slider-project/HeaderProject.jsx";
import { ProjectSlider } from "./components/Main/Slider-project/ProjectSlider.jsx";
import { FlotSlider } from "./components/Main/Flot/FlotSlider.jsx";
import { FooterWrapper } from "./components/Main/Footer/FooterWrapper.jsx";
import { Footer } from "./components/Main/Footer/Footer.jsx";

export const App = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const handleSlideChange = (newIndex) => {
    setCurrentIndex(newIndex);
  };

  const classeS = {
    prev: ["prev"],
    next: ["next"],
  };

  //модальное окно
  const [modalVisible, setModalVisible] = useState(false);
  //card
  const displayVisibleCard = galleryArr.slice(0, 4);
  const [cardVisible, setCardVisible] = useState(displayVisibleCard);
  const handleVisibleCard = (arr) => setCardVisible(arr);
  const [arr, setArr] = useState(galleryArr);
  //INPUT
  const [img, setImg] = useState("");
  const [descr, setDescr] = useState("");
  const [title, setTitle] = useState("");
  const date = new Date().toLocaleDateString("RU-ru", {
    month: "2-digit",
    day: "2-digit",
    year: "numeric",
  });
  //функция для добавлуния карточки
  const addCardHandler = () => {
    if (img && descr && title) {
      const newObject = {
        id: randomId(),
        image: img,
        date,
        description: descr,
        title,
      };
      const apdateObject = setArr((prev) => [...prev, newObject]);
      setImg("");
      setDescr("");
      setTitle("");
      setModalVisible((prev) => !prev);
      return apdateObject;
    } else {
      alert("Пусто");
    }
  };
  //функция для добавления рандомной карточки
  const handleRandomCard = () => {
    const images = arr.map(({ image }) => [image]);
    const randomImg = Math.trunc(Math.random() * 7) + 1;
    const obj = {
      id: randomId(),
      title: "Hello World",
      date,
      description:
        "Sit quis non facilisis posuere. Nec sit auctor nibh integer lacus. Posuere vel amet quam egestas pulvinar dictum nunc tellus vitae. Non amet lacus.",
      image: images[randomImg],
    };
    const card = galleryArr.push(obj);
    setModalVisible(false);
    return card;
  };

  const swiperRef = useRef(null);

  return (
    <>
      <Background currentIndex={currentIndex}>
        <Container>
          <Header />
          <About />
          <Slider onChangeSlide={handleSlideChange} {...classeS} />
        </Container>
      </Background>
      <Container>
        <News />
      </Container>
      <Wrapper>
        <Container>
          <Company history={historyShip} />
        </Container>
      </Wrapper>
      <Container>
        <GalleryHeader
          modalVisible={modalVisible}
          setModalVisible={setModalVisible}
          displayVisibleCard={displayVisibleCard}
          cardVisible={cardVisible}
          handleVisibleCard={handleVisibleCard}
          arr={arr}
          img={img}
          setImg={setImg}
          descr={descr}
          setDescr={setDescr}
          title={title}
          setTitle={setTitle}
          addCardHandler={addCardHandler}
          handleRandomCard={handleRandomCard}
        />
        <GalleryCards cardArrey={cardVisible} />
      </Container>
      <ProjectWrapper>
        <Container>
          <HeaderProject swiperRef={swiperRef} />
          <ProjectSlider swiperRef={swiperRef} />
        </Container>
      </ProjectWrapper>
      <Container>
        <FlotSlider />
      </Container>
      <FooterWrapper>
        <Container>
          <Footer />
        </Container>
      </FooterWrapper>
    </>
  );
};
