import { useEffect, useState, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { recuperarEmpleadosAsignados } from '../api/asignacionesApi';
import { traerUltimoIdSemana } from '../api/semanasApi';
import { registrarPago } from '../api/pagosApi';
import { getHistorialKilosByEmpleado } from '../api/jornalesApi';
import { getHistorialAdelantosByEmpleado } from '../api/adelantosApi';
import { actualizarEstado } from '../store/slices/stateSlice';
import { convertirAPesosColombiano } from '../utils/formatter';
import { calcularValorKilo, calcularSalario as calcularSalarioEmpleado, agruparPorFecha } from '../utils/gestionUtils';
import { showErrorAlert, showSuccessAlert } from '../components/Alerts/AlertService';

export const useGestion = () => {
  const dispatch = useDispatch();

  const precioArroba = useSelector((state) => state.precioArroba.precio);

  const estado = useSelector((state) => state.estado.estado);

  const idFinca = sessionStorage.getItem('id_finca');

  const [idSemana, setIdSemana] = useState('');
  const [empleados, setEmpleados] = useState([]);
  const [termino, setTermino] = useState('');
  const [idAsignacion, setIdAsignacion] = useState('');

  const [historialKilos, setHistorialKilos] = useState({});
  const [historialAdelantos, setHistorialAdelantos] = useState({});

  const [cargando, setCargando] = useState(true);
  const [mensajeError, setMensajeError] = useState('');

  const ultimaConsultaHistorial = useRef(0);

  useEffect(() => {
    let activo = true;

    const cargarGestion = async () => {
      setMensajeError('');

      try {
        const responseSemana = await traerUltimoIdSemana(idFinca);
        const semanaActual = responseSemana.data;

        if (!activo) return;

        setIdSemana(semanaActual);

        if (!semanaActual) {
          setEmpleados([]);
          return;
        }

        const responseEmpleados = await recuperarEmpleadosAsignados(idFinca);

        if (activo) {
          setEmpleados(responseEmpleados.data);
        }
      } catch (error) {
        if (activo) {
          setMensajeError(error.response?.data?.error || error.response?.data?.message || 'No fue posible cargar la gestión diaria.');
        }
      } finally {
        if (activo) {
          setCargando(false);
        }
      }
    };

    cargarGestion();

    return () => {
      activo = false;
    };
  }, [idFinca, estado]);

  const calcularSalario = (kilos) => {
    return calcularSalarioEmpleado(kilos, precioArroba);
  };

  const cargarHistorial = async (id, consultarHistorial, setHistorial) => {
    const consultaActual = ++ultimaConsultaHistorial.current;

    setHistorial({});

    try {
      const response = await consultarHistorial(id);

      if (consultaActual !== ultimaConsultaHistorial.current) {
        return false;
      }

      setHistorial(agruparPorFecha(response.data));

      return true;
    } catch (error) {
      if (consultaActual === ultimaConsultaHistorial.current) {
        showErrorAlert('Error al consultar el historial', error.response?.data?.error || 'No fue posible recuperar el historial.');
      }

      return false;
    }
  };

  const traerHistorialKilos = (id) => {
    return cargarHistorial(id, getHistorialKilosByEmpleado, setHistorialKilos);
  };

  const traerHistorialAdelantos = (id) => {
    return cargarHistorial(id, getHistorialAdelantosByEmpleado, setHistorialAdelantos);
  };

  const realizarPago = async (idAsignacion, kilos) => {
    const cantidadKilos = Number(kilos);

    if (!Number.isFinite(cantidadKilos) || cantidadKilos <= 0) {
      showErrorAlert('Ups!', 'No puedes realizar el pago porque el empleado aún no ha trabajado.');

      return;
    }

    try {
      const valorKilo = calcularValorKilo(precioArroba);
      const valor = calcularSalario(cantidadKilos);

      if (!Number.isFinite(valor) || valor <= 0) {
        showErrorAlert('Pago inválido', 'Verifica el precio de la arroba.');
        return;
      }

      const observacion =
        `Recolecto ${kilos} kilos. ` + `Se pagó la arroba a: ${convertirAPesosColombiano(precioArroba)} ` + `y el kilo a: ${convertirAPesosColombiano(valorKilo)}.`;

      const pago = {
        valor,
        observacion,
        id_asignacion: idAsignacion,
      };

      const response = await registrarPago(pago);

      showSuccessAlert(response.message);
      setTermino('');
      dispatch(actualizarEstado());
    } catch (error) {
      showErrorAlert('Hubo un error al registrar el pago', error.response?.data?.error || 'No fue posible realizar el pago.');
    }
  };

  const empleadosAsig = empleados.filter((empleado) => (empleado.nombre ?? '').toLowerCase().includes(termino.toLowerCase()));

  return {
    dispatch,
    idSemana,
    empleados,
    empleadosAsig,
    termino,
    setTermino,
    idAsignacion,
    setIdAsignacion,
    historialKilos,
    setHistorialKilos,
    historialAdelantos,
    setHistorialAdelantos,
    traerHistorialKilos,
    traerHistorialAdelantos,
    calcularSalario,
    realizarPago,
    cargando,
    mensajeError,
  };
};
