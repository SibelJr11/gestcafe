import * as Yup from 'yup';

export const tiposCafe = ['CAFÉ VERDE', 'CAFÉ SECO', 'PASILLA'];

export const ventaInitialValues = (venta, idFinca) => ({
  fecha: venta?.fecha?.slice(0, 10) ?? '',
  cantidad: venta?.cantidad ?? '',
  valor: venta?.valor ?? '',
  tipo_cafe: venta?.tipo_cafe ?? '',
  id_finca: idFinca,
});

export const ventaValidationSchema = Yup.object({
  fecha: Yup.date().typeError('Ingrese una fecha válida *').required('La fecha es obligatoria *'),

  cantidad: Yup.number().required('La cantidad es obligatoria *').min(1, 'Debe ser mayor que 0 *'),

  valor: Yup.number().required('El valor es obligatorio *').min(1, 'Debe ser mayor que 0 *'),

  tipo_cafe: Yup.string()
    .oneOf(tiposCafe, 'Seleccione un tipo de café válido *') //
    .required('El tipo de café es obligatorio *'),
});
