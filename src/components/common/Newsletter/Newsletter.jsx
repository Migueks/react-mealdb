import { useState } from "react";
import { useForm } from "react-hook-form";
import styles from "./Newsletter.module.css";

export default function Newsletter() {
  const [isSubscribed, setIsSubscribed] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ mode: "onSubmit" });

  const onSubmit = (data) => {
    console.log("Email newsletter:", data.email);
    setIsSubscribed(true);
  };

  return (
    <section className={styles.newsletter}>
      <div className={styles.container}>
        <h3>Delicias en tu bandeja de entrada</h3>
        <p>
          Descubre el placer de comer sano sin renunciar al sabor. Suscríbete y
          recibe una nueva idea deliciosa cada mañana para inspirar tus comidas.
        </p>

        <div className={styles.formContainer}>
          {isSubscribed ? (
            <div className={styles.successMessage}>
              ¡Suscrito correctamente! 🎉 Revisa tu correo.
            </div>
          ) : (
            <form
              className={styles.subscribeForm}
              onSubmit={handleSubmit(onSubmit)}
              noValidate
            >
              <input
                type="email"
                placeholder="Tu correo electrónico..."
                className={styles.inputField}
                {...register("email", {
                  required: "El email es obligatorio",
                  pattern: {
                    value: /^\S+@\S+\.\S+$/,
                    message: "El formato del email no es válido",
                  },
                })}
              />

              <button type="submit" className={styles.submitButton}>
                Suscribirse
              </button>
            </form>
          )}
        </div>

        {!isSubscribed && errors.email && (
          <p className={styles.errorText}>{errors.email.message}</p>
        )}
      </div>
    </section>
  );
}
