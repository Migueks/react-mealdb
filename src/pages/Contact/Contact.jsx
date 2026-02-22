import styles from "./Contact.module.css";
import { useForm } from "react-hook-form";
import { useState } from "react";
import Newsletter from "../../components/common/Newsletter/Newsletter";

export default function Contact() {
  const [sent, setSent] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      type: "Recetas",
      message: "",
    },
    mode: "onBlur",
  });

  async function onSubmit(data) {
    setSent(false);
    await new Promise((r) => setTimeout(r, 600));

    reset();
    setSent(true);

    setSent(true);
    setTimeout(() => setSent(false), 4000);
  }

  return (
    <section className={styles.contact}>
      <h1 className={styles.title}>Contáctanos</h1>

      <div className={styles.container}>
        <div className={styles.chefCard}>
          <img src="/image/chef.webp" alt="Chef con mano haciendo okay" />
        </div>

        <form
          className={styles.form}
          onSubmit={handleSubmit(onSubmit)}
          noValidate
        >
          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <label>NOMBRE</label>
              <input
                id="name"
                type="text"
                placeholder="Introduce tu nombre..."
                className={errors.name ? styles.inputError : ""}
                {...register("name", {
                  required: "El nombre es obligatorio",
                  minLength: { value: 2, message: "Mínimo 2 caracteres" },
                })}
              />
              {errors.name && (
                <p className={styles.errorText}>{errors.name.message}</p>
              )}
            </div>

            <div className={styles.formGroup}>
              <label>DIRECCIÓN DE CORREO</label>
              <input
                id="email"
                type="email"
                placeholder="Tu correo electrónico..."
                className={errors.email ? styles.inputError : ""}
                {...register("email", {
                  required: "El correo electrónico es obligatorio",
                  pattern: {
                    value: /^\S+@\S+\.\S+$/,
                    message: "El formato del email no es válido",
                  },
                })}
              />
              {errors.email && (
                <p className={styles.errorText}>{errors.email.message}</p>
              )}
            </div>
          </div>

          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <label>ASUNTO</label>
              <input
                id="subject"
                type="text"
                placeholder="Introduce el asunto..."
                className={errors.subject ? styles.inputError : ""}
                {...register("subject", {
                  required: "El asunto es obligatorio",
                  minLength: { value: 4, message: "Mínimo 4 caracteres" },
                })}
              />
              {errors.subject && (
                <p className={styles.errorText}>{errors.subject.message}</p>
              )}
            </div>

            <div className={styles.formGroup}>
              <label>TIPO DE CONSULTA</label>
              <select id="type" {...register("type", { required: true })}>
                <option value="Recetas">Recetas</option>
                <option value="Soporte">Soporte técnico</option>
                <option value="Colaboracion">Colaboración</option>
                <option value="Otros">Otros</option>
              </select>
            </div>
          </div>

          <div className={styles.formGroup}>
            <label>MENSAJE</label>
            <textarea
              id="message"
              placeholder="Introduce tu mensaje..."
              rows="6"
              className={errors.message ? styles.inputError : ""}
              {...register("message", {
                required: "El mensaje es obligatorio",
                minLength: { value: 10, message: "Mínimo 10 caracteres" },
              })}
            />
            {errors.message && (
              <p className={styles.errorText}>{errors.message.message}</p>
            )}
          </div>

          <div className={styles.actionsRow}>
            <button
              type="submit"
              className={styles.submitBtn}
              disabled={isSubmitting}
            >
              {isSubmitting ? "Enviando..." : "Enviar"}
            </button>

            {sent && (
              <span
                className={styles.successText}
                role="status"
                aria-live="polite"
              >
                Petición enviada correctamente ✅
              </span>
            )}
          </div>
        </form>
      </div>

      <Newsletter />
    </section>
  );
}
