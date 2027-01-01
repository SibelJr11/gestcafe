import FarmRegisterForm from "../components/FarmRegisterForm";

const FarmRegisterPage = () => {
  return (
    <main
      className="relative min-h-screen flex items-center justify-center bg-gray-100 bg-cover bg-center"
      style={{
        backgroundImage: 'url("/images/fondo-cafetal.jpg")',
      }}
    >
      <div
        className="absolute inset-0 bg-black bg-opacity-50"
        aria-hidden="true"
      />

      <FarmRegisterForm esRegistroInicial />
    </main>
  );
};

export default FarmRegisterPage;