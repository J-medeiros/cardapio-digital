import { useParams, Link } from "react-router-dom";
import { getCookie } from "../utils/cookies";


function loadOrders() {
  try {
    return JSON.parse(localStorage.getItem("orders") || "[]");
  } catch {
    return [];
  }
}


// puxa o id 
export default function OrderStatus() {
  const { id } = useParams();
  const pedidos = loadOrders();

  // quando vem id exibe esse pedido. Quando não vem, exibe lista de pedidos do usuário logado.
  if (!id) {
    const cookie = getCookie("authUser");
    if (!cookie) {
      return (
        <div className="min-h-screen bg-gray-900 text-gray-200 p-6">
          <div className="container mx-auto">
            <div className="bg-gray-800 p-6 rounded-xl shadow">
              <p className="text-yellow-300 mb-4">
                Faça login para ver os pedidos.
              </p>
              <Link to="/login" className="text-amber-400 hover:underline">
                Entrar
              </Link>
            </div>
          </div>
        </div>
      );
    }

    const user = JSON.parse(cookie);
    const userOrders = [...pedidos]
      .reverse()
      .filter((o) => o.userId === user.id);

    if (userOrders.length === 0) {
      return (
        <div className="min-h-screen bg-gray-900 text-gray-200 p-6">
          <div className="container mx-auto">
            <div className="bg-gray-800 p-6 rounded-xl shadow">
              <p className="text-yellow-300 mb-4">
                Nenhum pedido encontrado para seu usuário.
              </p>
              <Link to="/cardapio" className="text-amber-400 hover:underline">
                Voltar ao cardápio
              </Link>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-gray-900 text-gray-200 p-6">
        <div className="container mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-bold text-amber-500">Meus Pedidos</h1>
            <Link
              to="/cardapio"
              className="text-sm text-gray-300 hover:underline"
            >
              Voltar ao Cardápio
            </Link>
          </div>

          <div className="space-y-4">
            {userOrders.map((pedido) => (
              <Link
                key={pedido.id}
                to={`/pedido/${pedido.id}`}
                className="block bg-gray-800 p-4 rounded-xl shadow hover:bg-gray-700"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-gray-400">
                      Pedido #{pedido.id}
                    </div>
                    <div className="text-white font-semibold">
                      {pedido.userNome}
                    </div>
                    <div className="text-sm text-gray-400">
                      Criado: {new Date(pedido.criadoEm).toLocaleString()}
                    </div>
                  </div>
                  <div className="text-amber-400 font-bold">
                    {pedido.status}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // exibir pedido específico (id definido)
  const pedido = pedidos.find((x) => String(x.id) === String(id));
  if (!pedido) {
    return (
      <div className="min-h-screen bg-gray-900 text-gray-200 p-6">
        <div className="container mx-auto">
          <div className="bg-gray-800 p-6 rounded-xl shadow">
            <p className="text-yellow-300 mb-4">Pedido não encontrado.</p>
            <Link to="/pedido" className="text-amber-400 hover:underline">
              Voltar
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 p-6">
      <div className="container mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-amber-500">
            Status do Pedido
          </h1>
          <Link to="/pedido" className="text-sm text-gray-300 hover:underline">
            Meus Pedidos
          </Link>
        </div>

        <div className="bg-gray-800 p-6 rounded-xl shadow">
          <div className="mb-4">
            <div className="text-sm text-gray-400">Pedido #{pedido.id}</div>
            <div className="text-xl font-semibold text-white">
              {pedido.userNome}
            </div>
            <div className="text-amber-400 mt-1">
              Status: <span className="font-bold">{pedido.status}</span>
            </div>
            <div className="text-sm text-gray-400">
              Criado em: {new Date(pedido.criadoEm).toLocaleString()}
            </div>
          </div>

          <div className="mb-4">
            <h3 className="text-lg font-semibold text-white">Itens</h3>
            <ul className="mt-2 space-y-2">
              {pedido.itens.map((it) => (
                <li
                  key={it.id}
                  className="flex items-center gap-4 bg-gray-900 p-3 rounded"
                >
                  <img
                    src={it.image}
                    alt={it.nome}
                    className="w-12 h-12 object-cover rounded"
                  />
                  <div className="flex-1">
                    <div className="text-white font-medium">{it.nome}</div>
                    <div className="text-sm text-gray-400">
                      Qtd: {it.quantidade || 1}
                    </div>
                  </div>
                  <div className="text-amber-400">
                    R$ {(it.preco * (it.quantidade || 1)).toFixed(2)}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-center justify-between">
            <div className="text-gray-300">Total</div>
            <div className="text-amber-400 font-bold text-lg">
              R$ {Number(pedido.total).toFixed(2)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
