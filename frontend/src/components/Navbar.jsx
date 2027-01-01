import { UserIcon, PowerIcon } from '@heroicons/react/24/solid';

import { useNavbar } from '../hooks/useNavbar';
import { convertirAPesosColombiano } from '../utils/formatter';

const Navbar = () => {
  const {
    nombreFinca,
    nombreCompleto,
    iniciales,
    precioArroba,
    precios,
    cambiarPrecioArroba,
    cerrarSesion,
  } = useNavbar();

  return (
    <div className="navbar relative z-20  bg-white w-full flex justify-between items-center h-20 drop-shadow-2xl px-2">
      <div className="w-auto">
        <label htmlFor="my-drawer-3" aria-label="Abrir menú">
          <img
            src="/images/LOGO_GESTCAFE.jpg"
            alt="Logo GestCafe"
            className="w-14 md:w-16"
          />
        </label>
      </div>

      <div className="text-sm md:text-lg text-start font-semibold text-[#1B1B1B]">
        📍 FINCA {nombreFinca}
      </div>

      <div className="flex items-center space-x-1">
        <div className="flex flex-col p-2 font-semibold text-[#1B1B1B]">
          <select
            className="select select-sm w-full text-sm md:text-lg bg-white"
            value={precioArroba}
            onChange={(event) => cambiarPrecioArroba(event.target.value)}
            aria-label="Precio arroba"
          >
            {precios.map((precio) => (
              <option key={precio} value={precio}>
                {convertirAPesosColombiano(precio)}
              </option>
            ))}
          </select>

          <span className="text-xs text-center">
            Precio arroba
          </span>
        </div>

        <div className="dropdown dropdown-end">
          <div
            tabIndex={0}
            role="button"
            aria-label="Menú de usuario"
            className="avatar online placeholder"
          >
            <div className="bg-neutral text-white w-12 h-12 flex items-center justify-center rounded-full">
              <span className="text-xl">{iniciales}</span>
            </div>
          </div>

          <ul
            tabIndex={0}
            className="fixed top-[80px] right-5 menu menu-sm dropdown-content bg-white text-[#1B1B1B] rounded-box mt-3 w-44 p-2 shadow z-50"
          >
            <li className="flex items-center">
              <span>
                <UserIcon className="w-5 h-5 text-[#1A4D2E]" />
                {nombreCompleto}
              </span>
            </li>

            <li className="flex items-center">
              <button type="button" onClick={cerrarSesion}>
                <PowerIcon className="w-5 h-5 text-red-500" />
                Cerrar sesión
              </button>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Navbar;