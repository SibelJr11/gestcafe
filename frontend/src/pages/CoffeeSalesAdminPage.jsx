import { Navigate } from 'react-router-dom';
import TableGestionSales from '../components/CoffeeSalesControl/Index';

const CoffeeSalesAdminPage = () => {
  const idFinca = sessionStorage.getItem('id_finca');

  if (!idFinca) {
    return <Navigate to="/" replace />;
  }

  return <TableGestionSales idFinca={idFinca} />;
};

export default CoffeeSalesAdminPage;