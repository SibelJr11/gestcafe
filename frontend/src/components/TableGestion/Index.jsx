import HeaderTable from "./HeaderTable";
import FooterTable from "./FooterTable";
import Table from "./Table";
import SearchInput from "./SearchInput";

import ModalEmpleado from "./Modals/ModalEmpleado";
import ModalSemana from "./Modals/ModalSemana";
import ModalAsignacion from "./Modals/ModalAsignacion";
import ModalKilo from "./Modals/ModalKilo";
import ModalHistorialKilos from "./Modals/ModalHistorialKilos";
import ModalAdelantos from "./Modals/ModalAdelantos";

import { useGestion } from "../../hooks/useGestion";

const TableGestion = () => {
  const {
    dispatch,
    idSemana,
    empleados,
    empleadosAsig,
    termino,
    setTermino,
    idAsignacion,
    setIdAsignacion,
    historialKilos,
    setHistorialKilos,
    historialAdelantos,
    setHistorialAdelantos,
    traerHistorialKilos,
    traerHistorialAdelantos,
    calcularSalario,
    realizarPago,
    cargando,
    mensajeError,
  } = useGestion();

  const abrirModal = (idModal) => {
    document.getElementById(idModal)?.showModal();
  };

  const abrirModalKilo = (id) => {
    setIdAsignacion(id);
    abrirModal("modal_kilos");
  };

  const abrirModalHistorialKilos = async (id) => {
    if (await traerHistorialKilos(id)) {
      abrirModal("modal_historial");
    }
  };

  const abrirModalHistorialAdelantos = async (id) => {
    if (await traerHistorialAdelantos(id)) {
      setIdAsignacion(id);
      abrirModal("modal_adelantos");
    }
  };

  return (
    <>
      <div className="card w-auto shadow-xl bg-white p-4 md:p-6">

        <HeaderTable
          id_semana={!cargando && !mensajeError ? idSemana : ""}
          dispatch={dispatch}
        />

        <ModalEmpleado setTermino={setTermino} />

        <ModalSemana />

        <ModalAsignacion
          id_semana={idSemana}
          empleados={empleados}
          setTermino={setTermino}
        />

        <ModalKilo
          id_asignacion={idAsignacion}
          setTermino={setTermino}
        />

        <ModalHistorialKilos
          historial={historialKilos}
          setHistorial={setHistorialKilos}
          setTermino={setTermino}
        />

        <ModalAdelantos
          historial={historialAdelantos}
          setHistorial={setHistorialAdelantos}
          setTermino={setTermino}
          id_asignacion={idAsignacion}
          dispatch={dispatch}
        />

        {cargando && (
          <p role="status" className="text-center text-gray-500 py-6">
            Cargando gestión diaria...
          </p>
        )}

        {!cargando && mensajeError && (
          <p role="alert" className="text-center text-red-500 py-6">
            {mensajeError}
          </p>
        )}

        {!cargando && !mensajeError && idSemana && (
          <>
            <SearchInput
              termino={termino}
              setTermino={setTermino} 
              placeholder="Buscar empleado..."
            />

            <Table
              empleadosAsig={empleadosAsig}
              calcularSalario={calcularSalario}
              abrirModalKilo={abrirModalKilo}
              abrirModalHistorialKilos={abrirModalHistorialKilos}
              abrirModalHistorialAdelantos={abrirModalHistorialAdelantos}
              realizarPago={realizarPago}
            />
          </>
        )}

        {!cargando && !mensajeError && !idSemana && (
          <button
            type="button"
            className="btn btn-md md:btn-lg bg-[#1A4D2E] border-none text-[#F4E3C0]"
            onClick={() => abrirModal("modal_semana")}
          >
            Crear nueva semana
          </button>
        )}

      </div>

      {!cargando && !mensajeError && (
        <div className="card w-auto shadow-xl bg-white p-6 mt-4">
          <FooterTable empleados={empleados} />
        </div>
      )}
    </>
  );
};

export default TableGestion;