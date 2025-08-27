import React from "react";
import logo from "../../assets/logo.svg";
import "../header/Header.scss";
import { GiHamburgerMenu } from "react-icons/gi";

const Header = () => {
  return (
    <header className="header">
      <div className="container">
        <nav className="navbar">
          <img
            className="navbar__logo"
            loading="lazy"
            src={logo}
            alt="Portfolio creator"
          />

          <ul className={`navbar__lists`}>
            <li className="navbar__list">
              <a href="#">Наши услуги</a>
            </li>
            <li className="navbar__list">
              <a href="#">Статьи</a>
            </li>
            <li className="navbar__list">
              <a href="#">Информация</a>
            </li>
            <li className="navbar__list">
              <a href="#">О нас</a>
            </li>
            <li className="navbar__list">
              <a href="#">Контакты</a>
            </li>
            <li className="navbar__next">
              <a href="#"></a>
            </li>
            <li className="navbar__next">
              <button className="btn">Отправить заявку</button>
            </li>
          </ul>
          <select className="navbar__select">
            <option value="РУС">Рус</option>
            <option value="UZB">Uzb</option>
            <option value="ENG">Eng</option>
          </select>
          <span className="navbar__menu">
            <GiHamburgerMenu />
            </span>
        </nav>
      </div>
    </header>
  );
};

export default Header;
