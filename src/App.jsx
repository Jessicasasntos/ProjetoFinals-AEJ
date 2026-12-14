import { useEffect, useState } from "react";
import "./App.css";
import Cabecalho from "./components/Cabecalho.jsx";
import Cartao from "./components/Cartao.jsx";

// Link da API: receitas da categoria frango
const linkFrango =
  "https://www.themealdb.com/api/json/v1/1/filter.php?c=Chicken";

// Português -> inglês
const traducoes = {
  frango: "chicken",
  galinha: "chicken",
  arroz: "rice",
  caril: "curry",
  sopa: "soup",
  asas: "wings",
  asa: "wing",
  coxas: "drumsticks",
  assado: "roast",
  grelhado: "barbecued",
  frito: "fried",
  crocante: "crispy",
  tarte: "pie",
  empada: "pie",
  salada: "salad",
  laranja: "orange",
  limao: "lemon",
  mel: "honey",
  alho: "garlic",
  picante: "chilli",
  massa: "pasta",
  batata: "potato",
  batatas: "potatoes",
  cogumelos: "mushroom",
  cenouras: "carrots",
  queijo: "cheese",
  sanduiche: "sandwich",
  hamburguer: "burger",
  espetadas: "skewers",
  espetada: "kebabs",
  tailandes: "thai",
  tailandesa: "thai",
  chines: "chinese",
  chinesa: "chinese",
  espanhol: "spanish",
  espanhola: "spanish",
  frances: "french",
  francesa: "french",
  japones: "japanese",
  agridoce: "sweet and sour",
  coco: "coconut",
};

// Tira acentos e põe em minúsculas
function normalizar(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

function App() {
  const [receitas, setReceitas] = useState([]);
  const [pesquisa, setPesquisa] = useState("");
  const [favoritos, setFavoritos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  // Ao abrir a página
  useEffect(() => {
    fetch(linkFrango)
      .then((res) => {
        if (!res.ok) throw new Error("Erro ao carregar as receitas");
        return res.json();
      })
      .then((dados) => setReceitas(dados.meals || []))
      .catch((e) => setErro(e.message))
      .finally(() => setCarregando(false));
  }, []);

  // pesquizar pratos
  const palavras = normalizar(pesquisa).split(/\s+/).filter(Boolean);

  const receitasFiltradas = receitas.filter((receita) => {
    const nome = normalizar(receita.strMeal);
    return palavras.every((palavra) => {
      const emIngles = traducoes[palavra];
      return nome.includes(palavra) || (emIngles && nome.includes(emIngles));
    });
  });

   // adicinar pratos favoritos
  function alternarFavorito(id) {
    if (favoritos.length === 0) {
      setFavoritos([id]);
    } else if (favoritos.some((item) => item === id)) {
      setFavoritos(favoritos.filter((item) => item !== id));
    } else {
      setFavoritos([...favoritos, id]);
    }


  }
    console.log({ favoritos });
  return (
    <>
      <Cabecalho totalFavoritos={favoritos} />

      <main className="mx-auto max-w-6xl px-4 py-6">
        <input
          value={pesquisa}
          onChange={(e) => setPesquisa(e.target.value)}
          placeholder="Pesquisar receita de frango (ex: arroz, caril, sopa, asas)"
          className="mb-6 w-full rounded border px-3 py-2"
        />

        {carregando && <p>A carregar...</p>}
        {erro && <p className="text-red-600">{erro}</p>}
        {!carregando && !erro && receitasFiltradas.length === 0 && (
          <p>Nenhuma receita encontrada.</p>
        )}

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {receitasFiltradas.map((receita) => (
            <Cartao
              key={receita.idMeal}
              receita={receita}
              favorito={favoritos.includes(receita.idMeal)}
              onFavorito={() => alternarFavorito(receita.idMeal)}
            />
          ))}
        </div>
      </main>
    </>
  );
}

export default App;
