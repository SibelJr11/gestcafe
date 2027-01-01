import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { loginUsuario } from "../api/usuariosApi";
import { setAuth } from "../store/slices/authSlice";
import { socket } from "../services/socketService";
import {
  showErrorAlert,
  showSuccessAlert,
} from "../components/Alerts/AlertService";

export const useLogin = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = async (values) => {
    try {
      const response = await loginUsuario(values);
      const { usuario, token, message } = response;

      const fullName = `${usuario.nombres} ${usuario.apellidos}`;

      dispatch(setAuth({ usuario, token }));

      socket.connect();

      socket.emit("userLoggedIn", {
        id: usuario.no_identificacion,
        nombre: fullName,
      });

      showSuccessAlert(`Bienvenido, ${fullName}`,message,2000);

      navigate("/farms");

    } catch (error) {
      const errorMessage =
         error.response?.data?.error ||
         error.response?.data?.message ||
        "No fue posible iniciar sesión. Inténtalo nuevamente.";

      showErrorAlert(
        "Hubo un error al iniciar sesión",
        errorMessage
      );
    }
  };

  return { handleLogin };
};