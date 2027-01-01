import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

import { editarFinca, registrarFinca } from '../api/fincasApi';
import { actualizarEstado } from '../store/slices/stateSlice';
import { farmInitialValues } from '../validations/farmValidation';

import { showConfirmationAlert, showErrorAlert, showSuccessAlert } from '../components/Alerts/AlertService';

export const useFarmRegister = ({ finca, esRegistroInicial, onCerrar }) => {
  const usuario = useSelector((state) => state.auth.usuario);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const esEdicion = Boolean(finca?.id_finca);

  const idPropietario = esRegistroInicial ? localStorage.getItem('propietario') || usuario?.no_identificacion : usuario?.no_identificacion;

  const valoresIniciales = farmInitialValues(finca, idPropietario);

  const guardarFinca = async (values, { resetForm }) => {
    if (!idPropietario) {
      showErrorAlert('No fue posible guardar la finca', 'No se ha identificado al propietario.');

      return;
    }

    const datosFinca = {
      ...values,
      id_propietario: idPropietario,
    };

    let response;

    try {
      response = esEdicion ? await editarFinca(finca.id_finca, datosFinca) : await registrarFinca(datosFinca);
    } catch (error) {
      const mensajeError = error.response?.data?.error || error.response?.data?.message || 'No fue posible guardar los datos. Inténtalo nuevamente.';

      showErrorAlert(esEdicion ? 'Hubo un error al modificar la finca' : 'Hubo un error al registrar la finca', mensajeError);

      return;
    }

    if (esRegistroInicial && !esEdicion) {
      const agregarOtraFinca = await showConfirmationAlert(response.message, '¿Deseas agregar otra finca?', 'success');

      resetForm();

      if (!agregarOtraFinca) {
        localStorage.removeItem('propietario');
        navigate('/');
      }

      return;
    }

    showSuccessAlert(response.message);

    resetForm();
    onCerrar?.();

    dispatch(actualizarEstado());
  };

  return {
    valoresIniciales,
    esEdicion,
    guardarFinca,
  };
};
