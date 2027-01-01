import {
  ChartBarIcon,
  HomeIcon,
  CurrencyDollarIcon,
  PresentationChartLineIcon,
  BuildingStorefrontIcon,
  TagIcon,
} from '@heroicons/react/24/solid';

import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

const opcionesMenu = [
  {
    ruta: '/home',
    nombre: 'Inicio',
    icono: HomeIcon,
  },
  {
    ruta: '/home/table-gestion',
    nombre: 'Gestión diaria',
    icono: PresentationChartLineIcon,
  },
  {
    ruta: '/home/table-sales',
    nombre: 'Producción de café',
    icono: TagIcon,
  },
  {
    ruta: '/home/payment-history',
    nombre: 'Historial de Pagos',
    icono: CurrencyDollarIcon,
  },
  {
    ruta: '/home/farms-details',
    nombre: 'Mis Fincas',
    icono: BuildingStorefrontIcon,
    roles: ['PROPIETARIO'],
  },
  {
    ruta: '/home/analytics',
    nombre: 'Gráficos / Estadísticas',
    icono: ChartBarIcon,
  },
];

const Sidebar = () => {
  const rol = useSelector((state) => state.auth.usuario?.rol);

  const opcionesPermitidas = opcionesMenu.filter(
    (opcion) => !opcion.roles || opcion.roles.includes(rol)
  );

  return (
    <div className="drawer-side">
      <label
        htmlFor="my-drawer-3"
        aria-label="Cerrar menú"
        className="drawer-overlay"
      />

      <ul className="menu bg-[#1A4D2E] min-h-full w-56 md:w-60 flex flex-col items-start text-[#F4E3C0]">
        {opcionesPermitidas.map(({ ruta, nombre, icono: Icono }) => (
          <li className="w-full" key={ruta}>
            <Link
              to={ruta}
              className="flex items-center justify-start p-4 hover:bg-[#2E7D32] transition-colors duration-300 w-full"
            >
              <Icono className="h-7 w-7 text-[#F4E3C0]" />

              <span className="inline-block ml-3 text-sm font-medium">
                {nombre}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Sidebar;