import * as Yup from 'yup';
import { verificarUsuario } from '../api/usuariosApi';

const numbersPattern = /^[0-9]+$/;
const lettersPattern = /^[a-zA-ZñÑáéíóúÁÉÍÓÚüÜ\s]+$/;

export const signUpInitialValues = {
  no_identificacion: '',
  tipo_documento: '',
  rol: '',
  nombres: '',
  apellidos: '',
  celular: '',
  correo: '',
  password: '',
};

const validarUsuarioExistente = async function (value) {
  if (!value || !numbersPattern.test(value)) return true;

  try {
    const response = await verificarUsuario(value);

    return !response.existe;
  } catch (error) {
    return this.createError({
      message: 'No fue posible verificar el usuario.',
    });
  }
};

export const signUpValidationSchema = Yup.object({
  rol: Yup.string().required('El tipo de rol es obligatorio *'),

  tipo_documento: Yup.string().required('El tipo de documento es obligatorio *'),

  no_identificacion: Yup.string()
    .required('El número de identificación es obligatorio *')
    .matches(numbersPattern, 'Debe contener solo números *')
    .test('usuario-existente', 'El usuario ya está registrado en el sistema *', validarUsuarioExistente),

  nombres: Yup.string().required('Los nombres son obligatorios *').matches(lettersPattern, 'Solo se permiten letras y espacios').min(2, 'Debe tener al menos 2 caracteres *'),

  apellidos: Yup.string().required('Los apellidos son obligatorios *').matches(lettersPattern, 'Solo se permiten letras y espacios').min(2, 'Debe tener al menos 2 caracteres *'),

  celular: Yup.string()
    .required('El número celular es obligatorio *')
    .matches(numbersPattern, 'Debe contener solo números *')
    .min(10, 'Debe tener al menos 10 dígitos *')
    .max(10, 'Debe tener máximo 10 dígitos *'),

  correo: Yup.string().email('Debe ser un correo válido *').nullable(),

  password: Yup.string().required('La contraseña es obligatoria *').min(8, 'La contraseña debe tener al menos 8 caracteres *'),
});
