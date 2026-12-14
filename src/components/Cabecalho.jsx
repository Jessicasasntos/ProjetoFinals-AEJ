import { useEffect } from "react";
import { LogoIcon } from "../assets/icons/logo";
import { useState } from "react";

function Cabecalho({ totalFavoritos }) {
  const [number, setNumber] = useState(3);
  useEffect(() => {
    updateNumber();
  }, [totalFavoritos, number]);

  console.log(totalFavoritos, number);

  const updateNumber = () => {
    setNumber(totalFavoritos.length);
  };

  return (
    <header className="bg-emerald-700 text-white ">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-6">
        <div className="flex items-center gap-3">
          <LogoIcon size={40} />
        </div>

        <div className="flex flex-col gap-1 text-white items-start">
          <span className="text-3xl font-bold justify-items-center ">
            Receitas dos melhores Frangos do Mundo{" "}
          </span>
        </div>

        <p className="rounded-full bg-white px-4 py-2 font-semibold text-emerald-800">
          Melhores Pratos: {number}
        </p>
      </div>
      <div>
        <p className="mt-1 text-emerald-100">
          Descobre as melhores receitas feitas com a chefa Aniltona.
        </p>
      </div>
    </header>
  );
}

export default Cabecalho;
