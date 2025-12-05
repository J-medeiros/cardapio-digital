import { Navigate, useLocation } from "react-router-dom";
import { getCookie } from "../utils/cookies";

export default function ProtectedRoute({ children }) {
  const location = useLocation();
  const auth = getCookie("authUser");
  if (!auth) {
    return <Navigate to="/Home" state={{ from: location }} replace />;
  }
  return children;
}
