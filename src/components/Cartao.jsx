function Cartao({ receita, favorito, onFavorito }) {
  return (
    <article className="rounded-lg border bg-white p-4 shadow-sm">
      <img
        src={receita.strMealThumb}
        alt={receita.strMeal}
        className="mb-3 h-48 w-full rounded object-cover"
      />
      <h2 className="text-xl font-bold">{receita.strMeal}</h2>
      <p>Origem: {receita.strArea || receita.strCountry || "—"}</p>

      <button
        onClick={onFavorito}
        className="mt-3 rounded bg-emerald-100 px-3 py-1 text-emerald-800"
      >
        {favorito ? "★ Remover" : "☆ Melhor prato"}
      </button>
    </article>
  );
}

export default Cartao;