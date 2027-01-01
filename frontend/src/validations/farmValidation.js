import * as Yup from 'yup';

const patronLetras = /^[a-zA-ZñÑáéíóúÁÉÍÓÚüÜ\s]+$/;
const patronNumeros = /^[0-9]+$/;

const validarTexto = (mensaje) =>
  Yup.string()
    .required(mensaje)
    .matches(patronLetras, 'Solo se permiten letras y espacios') //
    .min(2, 'Debe tener al menos 2 caracteres *');

export const farmInitialValues = (finca, idPropietario) => ({
  nombre: finca?.nombre ?? '',
  ubicacion: finca?.ubicacion ?? '',
  cultivo: finca?.cultivo ?? '',
  hectareas: finca?.hectareas ?? '',
  id_propietario: idPropietario ?? '',
});

export const farmValidationSchema = Yup.object({
  nombre: validarTexto('El nombre es obligatorio *'),

  ubicacion: validarTexto('La ubicación es obligatoria *'),

  cultivo: validarTexto('El tipo de cultivo es obligatorio *'),

  hectareas: Yup.string().required('El número de hectáreas es obligatorio *').matches(patronNumeros, 'Debe contener solo números *'),
});
