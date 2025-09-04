// src/pages/Premium.jsx
const premium = [
  {
    id: 1,
    nome: "Zadig&Voltaire + Swarovski",
    imagem: "/bolsa.png",
    botao: "Quero ser AGORA+",
  },
  {
    id: 2,
    nome: "Disco Autografado COLD PLAY",
    imagem: "/disco.png",
    botao: "Quero ser AGORA+",
  },
];

export default function Premium() {
  return (
    <div className="premium-container">
      {premium.map((j) => (
        <div key={j.id} className="premium-card">
          <img src={j.imagem} alt={j.nome} className="premium-img" />
          <div className="premium-info">
            <h3>{j.nome}</h3>
            <button>{j.botao}</button>
          </div>
        </div>
      ))}
    </div>
  );
}
