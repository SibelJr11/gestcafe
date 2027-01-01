import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

import { getInfoVentasCafeSeco, getInfoVentasCafeVerde, getInfoVentasPasilla } from '../api/ventasApi';

const CONSULTAS_CAFE = [
  {
    tipoCafe: 'CAFÉ SECO',
    consultar: getInfoVentasCafeSeco,
  },
  {
    tipoCafe: 'CAFÉ VERDE',
    consultar: getInfoVentasCafeVerde,
  },
  {
    tipoCafe: 'PASILLA',
    consultar: getInfoVentasPasilla,
  },
];

const consultarProduccion = async (idFinca, anio, consultas) => {
  const resultados = await Promise.allSettled(
    consultas.map(async ({ tipoCafe, consultar }) => {
      const response = await consultar(idFinca, anio);

      if (!Array.isArray(response?.data)) {
        throw new Error('Respuesta no válida.');
      }

      return {
        tipoCafe,
        datos: response.data,
      };
    }),
  );

  const graficos = [];
  const fallos = [];

  resultados.forEach((resultado, indice) => {
    if (resultado.status === 'fulfilled') {
      graficos.push(resultado.value);
    } else {
      fallos.push(consultas[indice].tipoCafe.toLowerCase());
    }
  });

  return {
    graficos,
    mensajeError: fallos.length ? `No fue posible cargar: ${fallos.join(', ')}.` : '',
  };
};

export const useAnalytics = (idFinca) => {
  const estado = useSelector((state) => state.estado.estado);
  const idUsuario = useSelector((state) => state.auth.usuario?.no_identificacion);

  const [anio, setAnio] = useState(new Date().getFullYear());
  const [resultado, setResultado] = useState(null);

  const claveConsulta = JSON.stringify([idFinca, idUsuario, anio]);

  useEffect(() => {
    let vigente = true;

    const cargarEstadisticas = async () => {
      if (!idFinca || !idUsuario) {
        setResultado({
          clave: claveConsulta,
          graficos: [],
          mensajeError: 'No fue posible identificar la finca o el usuario.',
        });

        return;
      }

      const response = await consultarProduccion(idFinca, anio, CONSULTAS_CAFE);

      if (vigente) {
        setResultado({
          clave: claveConsulta,
          ...response,
        });
      }
    };

    cargarEstadisticas();

    return () => {
      vigente = false;
    };
  }, [idFinca, idUsuario, anio, estado, claveConsulta]);

  const cargando = resultado?.clave !== claveConsulta;

  return {
    anio,
    setAnio,
    cargando,
    graficos: cargando ? [] : resultado.graficos.filter((grafico) => grafico.datos.length > 0),
    mensajeError: cargando ? '' : resultado.mensajeError,
  };
};
