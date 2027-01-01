import { Navigate } from 'react-router-dom';
import PaymentHistory from '../components/PaymentHistory/Index';

const PaymentHistoryPage = () => {
  const idFinca = sessionStorage.getItem('id_finca');

  if (!idFinca) {
    return <Navigate to="/" replace />;
  }

  return <PaymentHistory key={idFinca} idFinca={idFinca} />;
};

export default PaymentHistoryPage;