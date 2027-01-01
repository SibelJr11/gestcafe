const FarmCard = ({ finca, onSeleccionar }) => {

  const administradorAsignado =
    finca.id_administrador !== null &&
    finca.id_administrador !== undefined;

  const nombreAdministrador = administradorAsignado
    ? [finca.nombres_admin, finca.apellidos_admin]
        .filter(Boolean)
        .join(" ")
    : [finca.nombres_prop, finca.apellidos_prop]
        .filter(Boolean)
        .join(" ");

  const infoClassName =
    "text-xs font-semibold text-[#E0D2B8]";

  return (
    <article className="relative card col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-3 image-full shadow-md hover:shadow-xl transform transition-transform duration-300 hover:scale-105 rounded-xl">

     <figure>
       <img
         src="/images/finca-cafetera.jpg"
         alt=""
         className="object-cover h-full w-full"
       />
     </figure>
     
      <div className="card-body">
        <h2 className="text-md md:text-lg font-semibold text-[#F4E3C0]">
          FINCA {finca.nombre}
        </h2>

        <p className={infoClassName}>
          ADMINISTRADOR:{" "}
          <span className="font-medium">
            {nombreAdministrador || "No disponible"}
          </span>
        </p>

        <p className={infoClassName}>
          UBICACIÓN:{" "}
          <span className="font-medium">
            {finca.ubicacion}
          </span>
        </p>

        <p className={infoClassName}>
          HECTÁREAS:{" "}
          <span className="font-medium">
            {finca.hectareas}
          </span>
        </p>
      </div>

      <button
        type="button"
        onClick={() =>
          onSeleccionar(finca.id_finca, finca.nombre)
        }
        aria-label={`Gestionar finca ${finca.nombre}`}
        className="absolute inset-0 z-30 cursor-pointer rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A4D2E]"
      />

    </article>
  );
};

export default FarmCard;