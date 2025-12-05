import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import initialUsers from "../data/usuarios";

function getStoredUsers() {
  try {
    const saved = JSON.parse(localStorage.getItem("usuarios") || "[]");
    return [...initialUsers, ...saved];
  } catch {
    return [...initialUsers];
  }
}

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [step, setStep] = useState(1); // 1 = procurar, 2 = redefinir
  const [newPass, setNewPass] = useState("");
  const [message, setMessage] = useState("");

  function handleFind(e) {
    e?.preventDefault();
    const users = getStoredUsers();
    const u = users.find((x) => x.email.toLowerCase() === email.toLowerCase());
    if (!u) {
      setMessage("Email não cadastrado.");
      return;
    }
    setMessage("Email encontrado. Insira nova senha.");
    setStep(2);
  }

  function handleReset(e) {
    e?.preventDefault();
    if (!newPass) {
      setMessage("Informe a nova senha.");
      return;
    }
    const stored = JSON.parse(localStorage.getItem("usuarios") || "[]");
    const idx = stored.findIndex(
      (x) => x.email.toLowerCase() === email.toLowerCase()
    );
    if (idx === -1) {
      // usuário pode estar só em initialUsers -> criamos um registro com nova senha
      const base = getStoredUsers().find(
        (x) => x.email.toLowerCase() === email.toLowerCase()
      );
      if (!base) {
        setMessage("Erro ao redefinir senha.");
        return;
      }
      const novo = { ...base, id: Date.now(), senha: newPass };
      stored.push(novo);
      localStorage.setItem("usuarios", JSON.stringify(stored));
      setMessage("Senha redefinida.");
      navigate("/login");
      return;
    }
    stored[idx].senha = newPass;
    localStorage.setItem("usuarios", JSON.stringify(stored));
    setMessage("Senha redefinida com sucesso.");
    navigate("/login");
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 p-6">
      <div className="w-full max-w-md bg-gray-800 rounded-xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-amber-500 mb-4 text-center">
          Redefinir Senha
        </h2>

        {message && (
          <div className="mb-4 text-sm text-yellow-300">{message}</div>
        )}

        {step === 1 && (
          <form onSubmit={handleFind} className="space-y-4">
            <input
              type="email"
              required
              placeholder="Email cadastrado"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 rounded-md bg-gray-700 text-white"
            />
            <div className="flex justify-between">
              <button
                type="submit"
                className="bg-amber-600 hover:bg-amber-700 px-6 py-2 rounded-md text-white font-semibold"
              >
                Procurar
              </button>
              <Link
                to="/login"
                className="text-sm text-gray-300 hover:underline"
              >
                Voltar
              </Link>
            </div>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={handleReset} className="space-y-4">
            <input
              type="password"
              required
              placeholder="Nova senha"
              value={newPass}
              onChange={(e) => setNewPass(e.target.value)}
              className="w-full px-4 py-2 rounded-md bg-gray-700 text-white"
            />
            <div className="flex justify-end">
              <button
                type="submit"
                className="bg-amber-600 hover:bg-amber-700 px-6 py-2 rounded-md text-white font-semibold"
              >
                Redefinir
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
