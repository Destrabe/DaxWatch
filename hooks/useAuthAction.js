import { useRef, useState } from "react";

export function useAuthAction() {
  const [error, setError] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const processingRef = useRef(false);

  const executeAuth = async (authFunction, providerName = "tu cuenta") => {
    if (processingRef.current) return false;

    processingRef.current = true;
    setError("");
    setIsProcessing(true);

    try {
      await authFunction();
      return true;
    } catch (err) {
      if (
        err.code === "auth/popup-closed-by-user" ||
        err.code === "auth/cancelled-popup-request"
      ) {
        return false;
      }

      switch (err.code) {
        case "auth/user-not-found":
          setError("No existe ninguna cuenta asociada a este correo.");
          break;
        case "auth/wrong-password":
          setError("Contraseña incorrecta. Inténtalo de nuevo.");
          break;
        case "auth/invalid-credential":
          setError("Correo o contraseña incorrectos.");
          break;
        case "auth/email-already-in-use":
          setError("Ese correo ya está registrado. Intenta iniciar sesión.");
          break;
        case "auth/invalid-email":
          setError("El formato del correo electrónico no es válido.");
          break;
        case "auth/weak-password":
          setError("La contraseña es muy débil. Usa al menos 6 caracteres.");
          break;
        case "auth/too-many-requests":
          setError(
            "Demasiados intentos fallidos. Espera unos minutos e inténtalo de nuevo.",
          );
          break;
        case "auth/account-exists-with-different-credential":
          setError(
            "Ya existe una cuenta asociada a este correo con otro proveedor.",
          );
          break;
        case "auth/network-request-failed":
          setError("Error de red. Revisa tu conexión e inténtalo de nuevo.");
          break;
        default:
          console.warn(`Error inesperado (${providerName}):`, err.code);
          setError(
            `Ocurrió un error al conectar con ${providerName}. Inténtalo más tarde.`,
          );
      }
      return false;
    } finally {
      processingRef.current = false;
      setIsProcessing(false);
    }
  };

  return { error, setError, isProcessing, executeAuth };
}
