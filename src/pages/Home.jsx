import { Link } from "react-router-dom";
import imgLogo from "../assets/img/logo_sofistia.png";

export default function Home() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center">
      <div className="w-full max-w-4xl bg-gray-800 rounded-xl shadow-lg p-10">
        <header className="mb-6">
          <h1 className="text-5xl font-extrabold text-amber-500">Sofistia</h1>
          <p className="text-gray-300 mt-2 text-lg">
            Gastronomia • Tecnologia • Experiência
          </p>
        </header>

        <section className="grid md:grid-cols-2 gap-8 items-center">
          <div className="text-left">
            <h2 className="text-2xl font-bold text-white mb-3">
              Bem-vindo ao nosso restaurante
            </h2>
            <p className="text-gray-300 mb-4">
              Ambiente acolhedor, ingredientes selecionados e pratos preparados
              com atenção aos detalhes. Unimos técnica culinária e tecnologia
              para oferecer uma experiência gastronômica moderna.
            </p>

            <p className="text-gray-400 mb-6">
              Navegue pelo cardápio digital, veja detalhes dos pratos e adicione
              ao carrinho com facilidade. Estamos prontos para servi-lo.
            </p>

            <div className="flex gap-4">
              <Link
                to="/cardapio"
                className="inline-block bg-amber-600 hover:bg-amber-700 text-white font-semibold px-8 py-3 rounded-lg shadow-lg transition"
              >
                Ver Cardápio
              </Link>
            </div>
          </div>

          <div className="hidden md:flex justify-center">
            <div className="w-56 h-56 bg-gradient-to-br from-gray-800 to-gray-700 rounded-xl shadow-inner flex items-center justify-center">
              <img
                src={imgLogo}
                alt="Destaque"
                className="w-full h-full object-cover rounded-xl"
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
