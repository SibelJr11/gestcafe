import axiosInstance from './axiosIntance';

export const registrarFinca = async (finca) => {
  const { data } = await axiosInstance.post('/api/fincas', finca);
  return data;
};

export const getFincasPorIdPropietario = async (idPropietario) => {
  const { data } = await axiosInstance.get(`/api/fincas/${idPropietario}`);
  return data;
};

export const getFincasPorIdAdministrador = async (idAdministrador) => {
  const { data } = await axiosInstance.get(`/api/fincas/admin/${idAdministrador}`);
  return data;
};

export const asignarAdmin = async (asignacion) => {
  const { data } = await axiosInstance.put(`/api/fincas/asignar-admin/${asignacion.id_finca}`, asignacion);
  return data;
};

export const editarFinca = async (idFinca, finca) => {
  const { data } = await axiosInstance.put(`/api/fincas/editar/${idFinca}`, finca);
  return data;
};

export const eliminarFinca = async (idFinca) => {
  const { data } = await axiosInstance.delete(`/api/fincas/eliminar/${idFinca}`);
  return data;
};
