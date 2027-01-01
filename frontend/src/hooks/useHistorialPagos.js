import { useEffect, useState } from 'react';
import { buscarTodosPagos } from '../api/pagosApi';

export const useHistorialPagos = (idFinca) => {
  const [pagos, setPagos] = useState([]);
  const [paginaActual, setPaginaActual] = useState(0);
  const [totalPaginas, setTotalPaginas] = useState(1);
  const [paginaSolicitada, setPaginaSolicitada] = useState(1);
  const [error, setError] = useState('');

  const cargando = paginaSolicitada !== null;
  const hayMasPagos = paginaActual < totalPaginas;

  useEffect(() => {
    if (paginaSolicitada === null) return;

    let vigente = true;

    const cargarPagos = async () => {
      try {
        const response = await buscarTodosPagos(idFinca, paginaSolicitada);

        if (!vigente) return;

        setPagos((anteriores) => (paginaSolicitada === 1 ? response.data : [...anteriores, ...response.data]));

        setPaginaActual(paginaSolicitada);
        setTotalPaginas(response.totalPaginas);
        setError('');
      } catch {
        if (vigente) {
          setError('No fue posible consultar los pagos.');
        }
      } finally {
        if (vigente) {
          setPaginaSolicitada(null);
        }
      }
    };

    cargarPagos();

    return () => {
      vigente = false;
    };
  }, [idFinca, paginaSolicitada]);

  const cargarMasPagos = () => {
    if (cargando || !hayMasPagos) return;

    setError('');
    setPaginaSolicitada(paginaActual + 1);
  };

  return {
    pagos,
    cargando,
    error,
    hayMasPagos,
    cargarMasPagos,
  };
};
