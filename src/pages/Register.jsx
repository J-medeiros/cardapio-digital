import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import initialUsers from "../data/usuarios";
import { setCookie } from "../utils/cookies";

function safeParseArray(key) {
  const raw = localStorage.getItem(key);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  // eslint-disable-next-line no-unused-vars
  } catch (err) {
    console.warn(
      `localStorage "${key}" inválido — limpando valor. Conteúdo:`,
      raw
    );
    // localStorage.removeItem(key);
    return [];
  }
}

function getStoredUsers() {
  return [...initialUsers, ...safeParseArray("usuarios")];
}

function saveUserToStorage(user) {
  const saved = safeParseArray("usuarios");
  saved.push(user);
  try {
    localStorage.setItem("usuarios", JSON.stringify(saved));
  } catch (err) {
    console.error("Erro ao salvar usuarios no localStorage:", err);
  }
}

export default function Register() {
  const navigate = useNavigate();

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [senhaConfirm, setSenhaConfirm] = useState("");
  const [telefone, setTelefone] = useState("");
  const [message, setMessage] = useState("");

  function handleRegister(e) {
    e?.preventDefault();
    setMessage("");
    if (!nome || !email || !senha || !senhaConfirm) {
      setMessage("Preencha todos os campos obrigatórios.");
      return;
    }
    if (senha !== senhaConfirm) {
      setMessage("As senhas não coincidem.");
      return;
    }
    const users = getStoredUsers();
    if (users.find((x) => x.email.toLowerCase() === email.toLowerCase())) {
      setMessage("Já existe um usuário com esse email.");
      return;
    }
    const novo = {
      id: Date.now(),
      nome,
      email,
      senha,
      telefone: telefone || "",
    };
    saveUserToStorage(novo);
    const auth = { id: novo.id, nome: novo.nome, email: novo.email };
    setCookie("authUser", JSON.stringify(auth), 7);
    localStorage.setItem("authUser", JSON.stringify(auth));
    navigate("/", { replace: true });
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 p-6">
      <div className="w-full max-w-lg bg-gray-800 rounded-xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-amber-500 mb-4 text-center">
          Criar Conta
        </h2>

        {message && (
          <div className="mb-4 text-sm text-yellow-300">{message}</div>
        )}

        <form onSubmit={handleRegister} className="space-y-4">
          <input
            type="text"
            required
            placeholder="Nome"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            className="w-full px-4 py-2 rounded-md bg-gray-700 text-white"
          />
          <input
            type="email"
            required
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 rounded-md bg-gray-700 text-white"
          />

          <div className="grid md:grid-cols-2 gap-4">
            <input
              type="password"
              required
              placeholder="Senha"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              className="w-full px-4 py-2 rounded-md bg-gray-700 text-white"
            />
            <input
              type="password"
              required
              placeholder="Confirmar Senha"
              value={senhaConfirm}
              onChange={(e) => setSenhaConfirm(e.target.value)}
              className="w-full px-4 py-2 rounded-md bg-gray-700 text-white"
            />
          </div>

          <input
            type="text"
            placeholder="Telefone (opcional)"
            value={telefone}
            onChange={(e) => setTelefone(e.target.value)}
            className="w-full px-4 py-2 rounded-md bg-gray-700 text-white"
          />

          <div className="flex justify-between items-center">
            <button
              type="submit"
              className="bg-amber-600 hover:bg-amber-700 px-6 py-2 rounded-md text-white font-semibold"
            >
              Registrar
            </button>
            <Link to="/login" className="text-sm text-gray-300 hover:underline">
              Já tem conta? Entrar
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
