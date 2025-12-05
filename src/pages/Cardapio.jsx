import React, { useState, useMemo } from "react";
import produtos from "../data/produtos";

// adicionar produto ao carrinho commo local localStorage
function getCart() {
  try {
    return JSON.parse(localStorage.getItem("carrinho") || "[]");
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem("carrinho", JSON.stringify(cart));
}

export default function Cardapio() {
  const [categoria, setCategoria] = useState("pratos");
  const [quantidades, setQuantidades] = useState({});

  const produtosFiltrados = useMemo(
    () => produtos.filter((p) => p.categoria === categoria),
    [categoria]
  );

  function adicionarAoCarrinho(prod) {
    const cart = getCart();
    const idx = cart.findIndex((i) => i.id === prod.id);
    if (idx === -1) {
      cart.push({ ...prod, quantidade: 1 });
    } else {
      cart[idx].quantidade = (cart[idx].quantidade || 1) + 1;
    }
    saveCart(cart);
    setQuantidades((q) => ({ ...q, [prod.id]: (q[prod.id] || 0) + 1 }));
  }

  return (
    <div className="min-h-screen bg-gray-900 pb-20">
      {/* top controls */}
      <div className="bg-gray-800 p-4 shadow-lg rounded-b-xl">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setCategoria("pratos")}
              className={`px-4 py-2 rounded-full text-sm font-semibold ${
                categoria === "pratos"
                  ? "bg-amber-600 text-white"
                  : "bg-gray-700 text-gray-300"
              }`}
            >
              Pratos
            </button>
            <button
              onClick={() => setCategoria("sobremesas")}
              className={`px-4 py-2 rounded-full text-sm font-semibold ${
                categoria === "sobremesas"
                  ? "bg-amber-600 text-white"
                  : "bg-gray-700 text-gray-300"
              }`}
            >
              Sobremesas
            </button>
            <button
              onClick={() => setCategoria("bebidas")}
              className={`px-4 py-2 rounded-full text-sm font-semibold ${
                categoria === "bebidas"
                  ? "bg-amber-600 text-white"
                  : "bg-gray-700 text-gray-300"
              }`}
            >
              Bebidas
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {produtosFiltrados.map((p) => (
            <div
              key={p.id}
              className="bg-gray-800 rounded-lg shadow-lg overflow-hidden flex flex-col h-full"
            >
              <div className="w-full overflow-hidden bg-gray-700 flex items-center justify-center h-44 sm:h-56 md:h-64 lg:h-72">
                <img
                  src={p.image}
                  alt={p.nome}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-white truncate">
                    {p.nome}
                  </h2>
                  <p className="text-amber-400 text-lg font-bold my-2">
                    R$ {Number(p.preco).toFixed(2)}
                  </p>
                  <p className="text-gray-400 text-sm line-clamp-2">
                    {p.descricao}
                  </p>
                </div>

                <div className="flex items-center justify-between mt-4">
                  <button
                    onClick={() => adicionarAoCarrinho(p)}
                    className="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded transition font-semibold text-sm"
                  >
                    Adicionar
                  </button>
                  {quantidades[p.id] && (
                    <span className="ml-2 text-white font-bold bg-amber-600 rounded-full px-3 py-1 text-sm">
                      {quantidades[p.id]}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
