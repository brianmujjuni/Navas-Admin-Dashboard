import { Navigate, Outlet } from "react-router-dom";
import { getCookie } from "./services/UserService";


export default function PrivateRoute() {
  const authToken = getCookie("_stl_ggl_ctc");

  return authToken ? <Outlet /> : <Navigate to="/" replace />;
}

