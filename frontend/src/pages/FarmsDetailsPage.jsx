import { useRef, useState } from 'react';
import { HomeModernIcon } from '@heroicons/react/24/solid';

import { useFarms } from '../hooks/useFarms';
import FarmRegisterForm from '../components/FarmRegisterForm';
import ModalAdmin from '../components/ModalAdmin';
import FarmDetailsCard from '../components/FarmDetailsCard.JSX';

const FarmsDetailsPage = () => {
  const {
    fincas,
    cargando,
    mensajeError,
    guardarIdFincaYRedirigir,
    borrarFinca,
    asignarAdministrador,
  } = useFarms();

  const [modalFinca, setModalFinca] = useState(null);
  const [fincaAdmin, setFincaAdmin] = useState(null);

  const modalFincaRef = useRef(null);
  const modalAdminRef = useRef(null);

  const abrirModalFinca = (finca = null) => {
    setModalFinca({ finca });
    modalFincaRef.current.showModal();
  };

  const abrirModalAdmin = (finca) => {
    setFincaAdmin(finca);
    modalAdminRef.current.showModal();
  };

  const cerrarModalFinca = () => {
    modalFincaRef.current.close();
    setModalFinca(null);
  };

  const cerrarModalAdmin = () => {
    modalAdminRef.current.close();
    setFincaAdmin(null);
  };

  const seleccionarFinca = (finca) => {
    guardarIdFincaYRedirigir(finca.id_finca, finca.nombre);
  };

  return (
    <div className="p-2">
      <dialog
        ref={modalFincaRef}
        id="modal_finca"
        className="modal"
        onClose={() => setModalFinca(null)}
      >
        {modalFinca && (
          <FarmRegisterForm
            finca={modalFinca.finca}
            esRegistroInicial={false}
            onCerrar={cerrarModalFinca}
          />
        )}
      </dialog>

      <dialog
        ref={modalAdminRef}
        id="modal_admin"
        className="modal"
        onClose={() => setFincaAdmin(null)}
      >
        {fincaAdmin && (
          <ModalAdmin
            finca={fincaAdmin}
            asignarAdministrador={asignarAdministrador}
            onCerrar={cerrarModalAdmin}
          />
        )}
      </dialog>

      <div className="flex justify-between mt-2">
        <h2 className="font-semibold text-[#1B1B1B] text-lg md:text-2xl">
          Mis fincas
        </h2>

        <button
          type="button"
          className="btn btn-sm text-xs sm:btn-sm lg:btn-md bg-[#1A4D2E] border-none text-[#F4E3C0] flex items-center gap-2"
          onClick={() => abrirModalFinca()}
        >
          <HomeModernIcon className="h-5 w-5" />
          Nueva finca
        </button>
      </div>

      {cargando && (
        <p className="text-center p-6 text-gray-500" role="status">
          Cargando fincas...
        </p>
      )}

      {mensajeError && (
        <p className="text-center p-6 text-red-500" role="alert">
          {mensajeError}
        </p>
      )}

      {!cargando && !mensajeError && fincas.length === 0 && (
        <p className="text-center p-6 text-gray-500">
          No hay fincas registradas.
        </p>
      )}

      <div className="grid grid-cols-12 place-items-center gap-4 mt-6">
        {fincas.map((finca) => (
          <FarmDetailsCard
            key={finca.id_finca}
            finca={finca}
            seleccionarFinca={seleccionarFinca}
            abrirModalFinca={abrirModalFinca}
            borrarFinca={borrarFinca}
            abrirModalAdmin={abrirModalAdmin}
          />
        ))}
      </div>
    </div>
  );
};

export default FarmsDetailsPage;