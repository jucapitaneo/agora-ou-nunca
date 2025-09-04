import React from "react";
// src/pages/Home.jsx
import Tick from "../../public/tick.png"; // substitua pelo caminho certo da sua imagem

export default function Home() {
  return (
    <div className="home-container">
      <div className="home-card">
        <div className="home-text">
          <h1>Bem-vindo ao nosso site!</h1>
          <p>Aqui você:</p>
          <ul>
            <li>
              Compra mais <span>RÁPIDO</span>
            </li>
            <li>
              Compra mais <span>BARATO</span>
            </li>
            <li>
              Compra mais <span>QUALIDADE</span>
            </li>
          </ul>
        </div>
        <img src={Tick} alt="Tick mascote" className="tick-img" />
      </div>
    </div>
  );
}
