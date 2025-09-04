// src/pages/Produtos.jsx
const produtos = [
  {
    id: 1,
    nome: "Óculos gravador",
    imagem: "/oculos.png",
    botao: "VER PROMOÇÃO",
  },
  {
    id: 2,
    nome: "Curso de inglês",
    imagem: "/cingles.png",
    botao: "VER PROMOÇÃO",
  },
];

export default function Produtos() {
  return (
    <div className="produtos-container">
      {produtos.map((p) => (
        <div key={p.id} className="produto-card">
          <img src={p.imagem} alt={p.nome} className="produto-img" />
          <div className="produto-info">
            <h3>{p.nome}</h3>
            <button>{p.botao}</button>
          </div>
        </div>
      ))}
    </div>
  );
}
