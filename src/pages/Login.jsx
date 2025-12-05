import { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import initialUsers from "../data/usuarios";
import { setCookie } from "../utils/cookies";

function getStoredUsers() {
  try {
    const saved = JSON.parse(localStorage.getItem("usuarios") || "[]");
    return [...initialUsers, ...saved];
  } catch {
    return [...initialUsers];
  }
}

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [users, setUsers] = useState(() => getStoredUsers());
  const [message, setMessage] = useState("");

  function handleLogin(e) {
    e?.preventDefault();
    const u = users.find((x) => x.email.toLowerCase() === email.toLowerCase());
    if (!u) {
      setMessage("Usuário não cadastrado.");
      return;
    }
    if (u.senha !== senha) {
      setMessage("Senha incorreta.");
      return;
    }
    const auth = { id: u.id, nome: u.nome, email: u.email };
    setCookie("authUser", JSON.stringify(auth), 7);
    localStorage.setItem("authUser", JSON.stringify(auth));
    navigate(from, { replace: true });
  }

  function handleGoogleSimulate() {
    const googleEmail = "user.google@example.com";
    let u = users.find(
      (x) => x.email.toLowerCase() === googleEmail.toLowerCase()
    );
    if (!u) {
      const novo = {
        id: Date.now(),
        nome: "Usuário Google",
        email: googleEmail,
        senha: "",
      };
      const saved = JSON.parse(localStorage.getItem("usuarios") || "[]");
      saved.push(novo);
      localStorage.setItem("usuarios", JSON.stringify(saved));
      setUsers(getStoredUsers());
      u = novo;
    }
    const auth = { id: u.id, nome: u.nome, email: u.email };
    setCookie("authUser", JSON.stringify(auth), 7);
    localStorage.setItem("authUser", JSON.stringify(auth));
    navigate("/", { replace: true });
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 p-6">
      <div className="w-full max-w-md bg-gray-800 rounded-xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-amber-500 mb-4 text-center">
          Entrar
        </h2>

        {message && (
          <div className="mb-4 text-sm text-yellow-300">{message}</div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <input
            type="email"
            required
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 rounded-md bg-gray-700 text-white"
          />
          <input
            type="password"
            required
            placeholder="Senha"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            className="w-full px-4 py-2 rounded-md bg-gray-700 text-white"
          />

          <div className="flex items-center justify-between">
            <button
              type="submit"
              className="bg-amber-600 hover:bg-amber-700 px-6 py-2 rounded-md text-white font-semibold"
            >
              Entrar
            </button>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleGoogleSimulate}
                className="bg-gray-700 px-3 py-2 rounded-md text-white"
              >
                Entrar com Google
              </button>
            </div>
          </div>

          <div className="flex justify-between text-sm text-gray-300 mt-2">
            <Link to="/forgot" className="text-amber-400 hover:underline">
              Esqueceu a senha?
            </Link>
            <Link to="/register" className="text-amber-400 hover:underline">
              Criar conta
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
