import { useNavigate } from "react-router-dom";
import {
  registrarUsuario
} from "../api/usuariosApi";
import { registrarSuscripcion } from "../api/suscripcionesApi";
import {
  showErrorAlert,
  showSuccessAlert,
} from "../components/Alerts/AlertService";

export const useSignUp = () => {
  const navigate = useNavigate();

  const guardarUsuario  = async (values,{ resetForm, setFieldError }) => {

    const { no_identificacion, rol } = values;

    let response;

    try {

      response = await registrarUsuario(values);

    } catch (error) {
      const errorMessage =
        error.response?.data?.error ||
        error.response?.data?.message ||
        "No fue posible registrar el usuario. Inténtalo nuevamente.";

      showErrorAlert("Hubo un error al registrar el usuario",errorMessage);
      return;
    }

    if (rol === "PROPIETARIO") {
      try {
        await registrarSuscripcion({id_usuario: no_identificacion});
        localStorage.setItem("propietario", no_identificacion);

      } catch (error) {
        showErrorAlert(
          "Registro de usuario realizado",
          "El usuario fue registrado, pero no se pudo completar la configuración del propietario. Contacta con soporte."
        );

        return;
      }
    }

    resetForm();

    showSuccessAlert(response.message);

    navigate(rol === "PROPIETARIO" ? "/register-farm" : "/");
  };

  return { guardarUsuario  };
};