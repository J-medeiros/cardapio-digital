import { useParams, useSearchParams, useNavigate } from "react-router-dom";
import produtos from "../data/produtos";

export default function ProdutoDetalhe() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [params] = useSearchParams();

  const produto = produtos.find((p) => p.id === Number(id));

  if (!produto) return <h1>Produto não encontrado</h1>;

  const destaque = params.get("destaque");

  return (
    <div>
      <button
        onClick={() => navigate(-1)}
        className="mb-4 bg-gray-200 px-4 py-2 rounded"
      >
        Voltar
      </button>

      <h1 className="text-3xl font-bold">{produto.nome}</h1>
      <p className="text-lg">Preço: R$ {produto.preco}</p>

      {destaque && (
        <p className="mt-2 text-yellow-500">🔥 Produto em destaque!</p>
      )}
    </div>
  );
}
