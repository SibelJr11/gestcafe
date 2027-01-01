import * as Yup from 'yup';
import { verificarUsuario } from '../api/usuariosApi';

const numbersPattern = /^[0-9]+$/;

export const adminInitialValues = (finca) => ({
  id_finca: finca?.id_finca ?? '',
  id_administrador: finca?.id_administrador ?? '',
});

const validarUsuarioExistente = async function (value) {
  if (!value || !numbersPattern.test(value)) return true;

  try {
    const response = await verificarUsuario(value);

    return response.existe === true;
  } catch (error) {
    if (error.response?.data?.existe === false) return false;

    return this.createError({
      message: 'No fue posible verificar el usuario.',
    });
  }
};

export const adminValidationSchema = Yup.object({
  id_administrador: Yup.string()
    .required('El número de cédula es obligatorio *')
    .matches(numbersPattern, 'Debe contener solo números *')
    .test('usuario-existente', 'El usuario no existe en el sistema *', validarUsuarioExistente),
});
