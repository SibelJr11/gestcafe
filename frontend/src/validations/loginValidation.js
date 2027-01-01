import * as Yup from "yup";

export const loginInitialValues = {
  no_identificacion: "",
  password: "",
};

export const loginValidationSchema = Yup.object({
  no_identificacion: Yup.string()
    .required("El usuario es obligatorio *")
    .matches(/^[0-9]+$/, "Solo se permiten números *"),

  password: Yup.string()
    .required("La contraseña es obligatoria *")
    .min(6, "La contraseña debe tener al menos 6 caracteres *"),
});