import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { traerVentas, registrarVenta, editarVenta } from '../api/ventasApi';
import { actualizarEstado } from '../store/slices/stateSlice';

export const useVentas = (idFinca) => {
  const estado = useSelector((state) => state.estado.estado);
  const dispatch = useDispatch();

  const [ventas, setVentas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let vigente = true;

    const cargarVentas = async () => {
      try {
        const response = await traerVentas(idFinca);

        if (vigente) {
          setVentas(response.data);
          setError('');
        }
      } catch {
        if (vigente) {
          setError('No fue posible consultar las ventas.');
        }
      } finally {
        if (vigente) {
          setCargando(false);
        }
      }
    };

    cargarVentas();

    return () => {
      vigente = false;
    };
  }, [idFinca, estado]);

  const guardarVenta = async (values, idVenta) => {
    const response = idVenta ? await editarVenta(idVenta, values) : await registrarVenta(values);

    dispatch(actualizarEstado());

    return response;
  };

  return {
    ventas,
    cargando,
    error,
    guardarVenta,
  };
};
