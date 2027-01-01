import { useHistorialPagos } from '../../hooks/useHistorialPagos';
import PaymentCard from './PaymentCard';

const PaymentHistory = ({ idFinca }) => {
  const { pagos, cargando, error, hayMasPagos, cargarMasPagos } =
    useHistorialPagos(idFinca);

  return (
    <div className="card w-auto shadow-xl bg-white p-4 md:p-6">
      <h1 className="text-lg md:text-2xl font-semibold text-[#1B1B1B] mb-4">
        Historial de Pagos
      </h1>

      {cargando && pagos.length === 0 && (
        <p className="text-center p-6 text-gray-500" role="status">
          Cargando pagos...
        </p>
      )}

      {error && (
        <p className="text-center text-red-500" role="alert">
          {error}
        </p>
      )}

      {!cargando && !error && pagos.length === 0 && (
        <p className="text-center p-6 text-gray-500">
          No hay pagos registrados.
        </p>
      )}

      <div className="space-y-4">
        {pagos.map((pago) => (
          <PaymentCard key={pago.id_pago} pago={pago} />
        ))}
      </div>

      {hayMasPagos && (!cargando || pagos.length > 0) && (
        <div className="mt-4 text-center">
          <button
            type="button"
            onClick={cargarMasPagos}
            disabled={cargando}
            className="btn btn-sm text-xs sm:btn-sm lg:btn-md border-none bg-[#1A4D2E] text-[#F4E3C0] rounded-lg"
          >
            {cargando ? 'Cargando pagos...' : error ? 'Reintentar' : 'Ver más'}
          </button>
        </div>
      )}
    </div>
  );
};

export default PaymentHistory;