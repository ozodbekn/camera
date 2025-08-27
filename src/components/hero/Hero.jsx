import React from "react";
import "./style.scss";
import cameras from "../../assets/cameras.png";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero__body">
        <h1 className="hero__title">
          Проектирование и установка систем видеонаблюдения
        </h1>
        <p className="hero__desc">Защитите свой бизнес от неожиданных сбоев!</p>
        <button className="btn">Узнать больше</button>
      </div>
      <img className="hero__image " src={cameras}></img>
    </section>
  );
};

export default Hero;
