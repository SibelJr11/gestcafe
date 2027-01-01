import { Navigate } from "react-router-dom";
import TableGestion from "../components/TableGestion/Index";

const GestionPage = () => {
  const idFinca = sessionStorage.getItem("id_finca");

  if (!idFinca) {
    return <Navigate to="/" replace />;
  }

  return <TableGestion />;
};

export default GestionPage;