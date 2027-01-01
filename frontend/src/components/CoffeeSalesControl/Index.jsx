import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useVentas } from '../../hooks/useVentas';
import HeaderTable from './HeaderTable';
import Table from './Table';
import ModalVenta from './Modals/ModalVenta';

const TableGestionSales = ({ idFinca }) => {
  const dispatch = useDispatch();
  const { ventas, cargando, error } = useVentas(idFinca);
  const [dataVenta, setDataVenta] = useState({});

  const abrirModalVenta = (venta = {}) => {
    setDataVenta(venta);
    document.getElementById('modal_venta').showModal();
  };

  return (
    <div className="card shadow-xl bg-white p-4 md:p-6">
      <HeaderTable abrirModalVenta={abrirModalVenta} />

      <ModalVenta
        dispatch={dispatch}
        venta={dataVenta}
        setDataVenta={setDataVenta}
      />

      {error && (
        <p className="text-red-500" role="alert">{error}</p>
      )}

      {cargando ? (
       <p className="text-center p-6 text-gray-500" role="status">
  Cargando ventas...
</p>
      ) : ventas.length > 0 ? (
        <Table
          ventas={ventas}
          abrirModalVenta={abrirModalVenta}
        />
      ) : !error && (
        <p className="text-center p-6 text-gray-500">
          No hay ventas registradas.
        </p>
      )}
    </div>
  );
};

export default TableGestionSales;