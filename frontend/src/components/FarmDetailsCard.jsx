import {
  PencilSquareIcon,
  UserPlusIcon,
  ArrowRightIcon,
} from '@heroicons/react/24/solid';

const buttonClass =
  'btn-sm flex items-center px-3 py-2 text-xs text-[#F4E3C0] bg-[#1A4D2E] rounded-lg';

const FarmDetailsCard = ({
  finca,
  seleccionarFinca,
  abrirModalFinca,
  borrarFinca,
  abrirModalAdmin,
}) => {
  const administrador =
    finca.id_administrador === null
      ? `${finca.nombres_prop} ${finca.apellidos_prop}`
      : `${finca.nombres_admin} ${finca.apellidos_admin}`;

  return (
    <div className="card col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-4 bg-white w-full shadow-md hover:shadow-xl transform transition-transform duration-1000 hover:scale-105 cursor-pointer rounded-xl">
      <div className="card-body">
        <h2 className="text-md md:text-lg font-semibold text-[#3F3F3F] flex items-center justify-between hover:text-[#3F3F3F]">
          FINCA {finca.nombre}

          <button
            type="button"
            className="relative flex items-center justify-center w-8 h-8 rounded-full transition-all duration-300 hover:bg-green-100"
            onClick={() => seleccionarFinca(finca)}
          >
            <ArrowRightIcon className="w-5 h-5 text-[#1A4D2E] transition-colors duration-300" />
          </button>
        </h2>

        <p className="text-xs font-semibold text-[#5E5E5E]">
          ADMINISTRADOR:{' '}
          <span className="font-medium">{administrador}</span>
        </p>

        <p className="text-xs font-semibold text-[#5E5E5E]">
          UBICACIÓN:{' '}
          <span className="font-medium">{finca.ubicacion}</span>
        </p>

        <p className="text-xs font-semibold text-[#5E5E5E]">
          HECTÁREAS:{' '}
          <span className="font-medium">{finca.hectareas}</span>
        </p>

        <div className="flex justify-between mt-4">
          <button
            type="button"
            className={buttonClass}
            onClick={() => abrirModalFinca(finca)}
          >
            <PencilSquareIcon className="h-4 w-4 mr-1" />
            Editar
          </button>

          <button
            type="button"
            className={buttonClass}
            onClick={() => borrarFinca(finca.id_finca)}
          >
            <PencilSquareIcon className="h-4 w-4 mr-1" />
            Eliminar
          </button>

          <button
            type="button"
            className={buttonClass}
            onClick={() => abrirModalAdmin(finca)}
          >
            <UserPlusIcon className="h-4 w-4 mr-1" />
            Asig admin
          </button>
        </div>
      </div>
    </div>
  );
};

export default FarmDetailsCard;