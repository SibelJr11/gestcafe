import axiosInstance from './axiosIntance';

export const registrarNuevoEmpleado = async (empleado) => {
  const { data } = await axiosInstance.post('/api/empleados', empleado);
  return data;
};

export const getEmpleadosByName = async (valor) => {
  const { data } = await axiosInstance.get('/api/empleados/buscar', {
    params: { search: valor },
  });

  return data;
};