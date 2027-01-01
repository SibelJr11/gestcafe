import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import { actualizarPrecioArroba } from '../store/slices/coffeePriceSlice';
import { clearAuth } from '../store/slices/authSlice';
import { persistor } from '../store/store';
import { socket } from '../services/socketService';

import { showSuccessAlert, showErrorAlert } from '../components/Alerts/AlertService';

const PRECIO_MINIMO = 5000;
const PRECIO_MAXIMO = 20000;
const INCREMENTO = 500;

const PRECIOS_ARROBA = Array.from({ length: (PRECIO_MAXIMO - PRECIO_MINIMO) / INCREMENTO + 1 }, (_, indice) => PRECIO_MINIMO + indice * INCREMENTO);

const obtenerIniciales = (nombre = '') =>
  nombre
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((palabra) => palabra[0])
    .join('')
    .toUpperCase();

export const useNavbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const usuario = useSelector((state) => state.auth.usuario);
  const precioArroba = useSelector((state) => state.precioArroba.precio);

  const nombreFinca = sessionStorage.getItem('nombre_finca') ?? '';

  const iniciales = obtenerIniciales(usuario?.nombres ?? '');

  const nombreCompleto = [usuario?.nombres, usuario?.apellidos].filter(Boolean).join(' ');

  const cambiarPrecioArroba = (valor) => {
    const precio = Number(valor);

    if (!PRECIOS_ARROBA.includes(precio)) return;

    dispatch(actualizarPrecioArroba(precio));
  };

  const cerrarSesion = async () => {
    dispatch(clearAuth());

    try {
      socket.disconnect();

      sessionStorage.removeItem('id_finca');
      sessionStorage.removeItem('nombre_finca');

      await persistor.flush();
      await persistor.purge();

      showSuccessAlert('Sesión cerrada', 'Has cerrado sesión correctamente.', 2000);
    } catch {
      showErrorAlert('Error al cerrar sesión', 'No fue posible completar la limpieza de la sesión.');
    } finally {
      navigate('/', { replace: true });
    }
  };

  return {
    nombreFinca,
    nombreCompleto,
    iniciales,
    precioArroba,
    precios: PRECIOS_ARROBA,
    cambiarPrecioArroba,
    cerrarSesion,
  };
};
