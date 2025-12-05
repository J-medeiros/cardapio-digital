import { NavLink, Link } from "react-router-dom";
import { useEffect, useState } from "react";

const linkStyles = (isActive) =>
  `px-4 py-2 rounded-full text-sm font-semibold ${
    isActive ? "bg-amber-600 text-white" : "text-gray-300 bg-transparent"
  }`;

function readCartCount() {
  try {
    const cart = JSON.parse(localStorage.getItem("carrinho") || "[]");
    return cart.reduce((s, it) => s + (it.quantidade || 0), 0);
  } catch {
    return 0;
  }
}

export default function Navbar() {
  const [count, setCount] = useState(() => readCartCount());

  useEffect(() => {
    function onStorage() {
      setCount(readCartCount());
    }
    window.addEventListener("storage", onStorage);
    // também atualizar no mesmo documento (quando local changes)
    const interval = setInterval(() => setCount(readCartCount()), 500);
    return () => {
      window.removeEventListener("storage", onStorage);
      clearInterval(interval);
    };
  }, []);

  return (
    <nav className="bg-gray-700 text-white p-4 shadow-md">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Link to="/" className="text-xl font-bold text-amber-500">
            Sofistia
          </Link>

          <div className="flex items-center gap-2">
            <NavLink to="/" className={({ isActive }) => linkStyles(isActive)}>
              Home
            </NavLink>
            <NavLink
              to="/cardapio"
              className={({ isActive }) => linkStyles(isActive)}
            >
              Cardápio
            </NavLink>

            <NavLink
              to="/pedido"
              className={({ isActive }) => linkStyles(isActive)}
            >
              Pedido
            </NavLink>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <NavLink
            to="/login"
            className={({ isActive }) => linkStyles(isActive)}
          >
            Login
          </NavLink>
          <Link
            to="/carrinho"
            className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center relative"
          >
            <span>🛒</span>
            {count > 0 && (
              <span className="absolute -top-2 -right-2 bg-amber-500 text-black rounded-full text-xs px-2">
                {count}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
}
