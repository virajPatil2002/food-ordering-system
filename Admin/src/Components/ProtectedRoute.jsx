import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const isAuth = localStorage.getItem("isAdmin");

  return isAuth === "true" ? children : <Navigate to="/login" />;
};

export default ProtectedRoute;