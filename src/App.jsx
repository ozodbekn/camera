import React from "react";
import Header from "./components/header/Header";
import Footer from "./components/footer/Footer";
import Main from "./components/main/Main";
import Button from "./components/ui/Button";
import Hero from "./components/hero/Hero";
import Opportunity from "./components/Opportunities/Opportunity";

const App = () => {
  const text = "hello world";
  let str = "Lorem ipsum";
  return (
    <div>
      <header>
        <Header />
      </header>
      <main>
        <Hero />
        <Opportunity />
      </main>
    </div>
  );
};

export default App;
