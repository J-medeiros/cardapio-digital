import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./layout/MainLayout";
import Home from "./pages/Home";
import Cardapio from "./pages/Cardapio";
import ProdutoDetalhe from "./pages/ProdutoDetalhe";
import ProtectedRoute from "./routes/ProtectedRoute";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import NotFound from "./pages/NotFound";
import Carrinho from "./pages/Carrinho";
import OrderStatus from "./pages/OrderStatus";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="cardapio" element={<Cardapio />} />
          <Route path="cardapio/:id" element={<ProdutoDetalhe />} />
          <Route path="carrinho" element={<Carrinho />} />
          <Route path="pedido" element={<OrderStatus />} />
          <Route path="pedido/:id" element={<OrderStatus />} />
        </Route>

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot" element={<ForgotPassword />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}