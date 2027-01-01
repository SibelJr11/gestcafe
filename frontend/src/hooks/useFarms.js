import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import {
  getFincasPorIdAdministrador,
  getFincasPorIdPropietario,
  eliminarFinca,
  asignarAdmin,
} from '../api/fincasApi';

import {
  showConfirmationAlert,
  showSuccessAlert,
  showErrorAlert,
} from '../components/Alerts/AlertService';

import { actualizarEstado } from '../store/slices/stateSlice';

export const useFarms = () => {
  const usuario = useSelector((state) => state.auth.usuario);
  const estado = useSelector((state) => state.estado.estado);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [fincas, setFincas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [mensajeError, setMensajeError] = useState('');

  const idUsuario = usuario?.no_identificacion;
  const rol = usuario?.rol;

  useEffect(() => {
    setFincas([]);
    setCargando(true);
  }, [idUsuario, rol]);

  useEffect(() => {
    let activo = true;

    const traerFincas = async () => {
      setMensajeError('');

      try {
        if (!idUsuario) {
          setMensajeError('No se ha identificado al usuario.');
          return;
        }

        if (rol !== 'PROPIETARIO' && rol !== 'ADMINISTRADOR') {
          setMensajeError('El usuario no tiene un rol válido.');
          return;
        }

        const consultarFincas =
          rol === 'PROPIETARIO'
            ? getFincasPorIdPropietario
            : getFincasPorIdAdministrador;

        const response = await consultarFincas(idUsuario);

        if (!Array.isArray(response.data)) {
          throw new Error('Listado de fincas no válido.');
        }

        if (activo) {
          setFincas(response.data);
        }
      } catch {
        if (activo) {
          setMensajeError('No fue posible cargar las fincas.');
        }
      } finally {
        if (activo) {
          setCargando(false);
        }
      }
    };

    traerFincas();

    return () => {
      activo = false;
    };
  }, [idUsuario, rol, estado]);

  const guardarIdFincaYRedirigir = (idFinca, nombre) => {
    try {
      sessionStorage.setItem('id_finca', idFinca);
      sessionStorage.setItem('nombre_finca', nombre);

      navigate('/home');
    } catch {
      showErrorAlert(
        'Hubo un error',
        'No fue posible seleccionar la finca.'
      );
    }
  };

  const borrarFinca = async (idFinca) => {
    try {
      const confirmado = await showConfirmationAlert(
        'Cuidado',
        '¿Estás seguro de eliminar esta finca?',
        'warning'
      );

      if (!confirmado) return;

      const response = await eliminarFinca(idFinca);

      dispatch(actualizarEstado());
      showSuccessAlert(response.message);

      if (sessionStorage.getItem('id_finca') === String(idFinca)) {
        sessionStorage.removeItem('id_finca');
        sessionStorage.removeItem('nombre_finca');

        navigate('/farms', { replace: true });
      }
    } catch {
      showErrorAlert(
        'Hubo un error',
        'No fue posible eliminar la finca.'
      );
    }
  };

  const asignarAdministrador = async (values) => {
    const response = await asignarAdmin(values);

    dispatch(actualizarEstado());

    return response;
  };

  return {
    fincas,
    cargando,
    mensajeError,
    guardarIdFincaYRedirigir,
    borrarFinca,
    asignarAdministrador,
  };
};