import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { getCookie } from "../utils/cookies";

function getStoredCart() {
  try {
    return JSON.parse(
      localStorage.getItem("carrinho") || localStorage.getItem("cart") || "[]"
    );
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem("carrinho", JSON.stringify(cart));
  localStorage.setItem("cart", JSON.stringify(cart));
}

export default function Carrinho() {
  const navigate = useNavigate();
  const [itens, setItens] = useState(() => getStoredCart());
  const [msg, setMsg] = useState("");

  function atualizarQuantidade(id, delta) {
    const novo = itens.map((it) =>
      it.id === id
        ? { ...it, quantidade: Math.max(1, (it.quantidade || 1) + delta) }
        : it
    );
    setItens(novo);
    saveCart(novo);
  }

  function removerItem(id) {
    const novo = itens.filter((it) => it.id !== id);
    setItens(novo);
    saveCart(novo);
  }

  function calcularTotal() {
    return itens.reduce(
      (s, it) => s + (it.preco || 0) * (it.quantidade || 1),
      0
    );
  }

  function handleCancelar() {
    setItens([]);
    saveCart([]);
    setMsg("Carrinho cancelado.");
  }

  function handleFinalizar() {
    const cookie = getCookie("authUser");
    if (!cookie) {
      setMsg("Você precisa fazer login para finalizar o pedido.");
      // redireciona para login, lembrando de voltar ao carrinho
      navigate("/login", { state: { from: "/carrinho" } });
      return;
    }

    // criar pedido
    const user = JSON.parse(cookie);
    const pedido = {
      id: Date.now(),
      userId: user.id,
      userNome: user.nome,
      itens,
      total: calcularTotal(),
      status: "Pendente",
      criadoEm: new Date().toISOString(),
    };

    const pedidos = JSON.parse(localStorage.getItem("orders") || "[]");
    pedidos.push(pedido);
    localStorage.setItem("orders", JSON.stringify(pedidos));

    // limpar carrinho e ir para status do pedido
    saveCart([]);
    setItens([]);
    navigate(`/pedido/${pedido.id}`);
  }

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 p-6">
      <div className="container mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-amber-500">Carrinho</h1>
          <Link
            to="/cardapio"
            className="text-sm text-gray-300 hover:underline"
          >
            Voltar ao Cardápio
          </Link>
        </div>

        {msg && <div className="mb-4 text-yellow-300">{msg}</div>}

        {itens.length === 0 ? (
          <div className="bg-gray-800 p-6 rounded-xl shadow">
            Seu carrinho está vazio.
          </div>
        ) : (
          <>
            <div className="space-y-4 mb-6">
              {itens.map((it) => (
                <div
                  key={it.id}
                  className="bg-gray-800 p-4 rounded-xl shadow flex items-center gap-4"
                >
                  <img
                    src={it.image}
                    alt={it.nome}
                    className="w-20 h-20 object-cover rounded-md"
                  />
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-white">
                      {it.nome}
                    </h3>
                    <p className="text-amber-400">
                      R$ {Number(it.preco).toFixed(2)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => atualizarQuantidade(it.id, -1)}
                      className="bg-gray-700 px-3 py-1 rounded"
                    >
                      -
                    </button>
                    <div className="px-3">{it.quantidade || 1}</div>
                    <button
                      onClick={() => atualizarQuantidade(it.id, 1)}
                      className="bg-gray-700 px-3 py-1 rounded"
                    >
                      +
                    </button>
                    <button
                      onClick={() => removerItem(it.id)}
                      className="text-red-400 ml-4"
                    >
                      Remover
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-gray-800 p-6 rounded-xl shadow flex flex-col md:flex-row items-center justify-between gap-4">
              <div>
                <div className="text-gray-300">Total:</div>
                <div className="text-amber-400 text-xl font-bold">
                  R$ {calcularTotal().toFixed(2)}
                </div>
              </div>

              <div className="flex gap-4 w-full md:w-auto">
                <button
                  onClick={handleCancelar}
                  className="flex-1 md:flex-initial bg-red-600 hover:bg-red-700 px-6 py-3 rounded text-white font-semibold"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleFinalizar}
                  className="flex-1 md:flex-initial bg-amber-600 hover:bg-amber-700 px-6 py-3 rounded text-white font-semibold"
                >
                  Finalizar Pedido
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
