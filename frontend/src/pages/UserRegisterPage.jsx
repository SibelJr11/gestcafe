import SignUpForm from "../components/SignUpForm";

const UserRegisterPage = () => {
  return (
    <main
      className="relative min-h-screen flex items-center justify-center bg-gray-100 bg-cover bg-center"
      style={{backgroundImage: 'url("/images/fondo-cafetal.jpg")'}}
    >
      <div
        className="absolute inset-0 bg-black bg-opacity-50"
        aria-hidden="true"
      />

      <SignUpForm />
    </main>
  );
};

export default UserRegisterPage;