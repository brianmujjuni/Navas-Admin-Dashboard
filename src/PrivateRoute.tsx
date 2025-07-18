import { Navigate, Outlet } from "react-router-dom";
import { getCookie } from "./services/UserService";
import Dashboard from "./Dashboard"; // adjust the path as needed

export default function PrivateRoute() {
  const authToken = getCookie("_stl_ggl_ctc");

  return authToken ? <Outlet /> : <Navigate to="/" replace />;
}

