import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="text-center mt-20">
      <h1 className="text-5xl font-bold">404</h1>
      <p className="mt-4 text-xl">Página não encontrada</p>

      <Link
        to="/"
        className="mt-6 inline-block bg-yellow-400 px-4 py-2 rounded"
      >
        Voltar para Home
      </Link>
    </div>
  );
}
