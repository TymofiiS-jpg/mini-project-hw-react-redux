import React from "react";
import { useForm } from "react-hook-form";
import { connect } from "react-redux";
import { login } from "../../redux/actions";
import styles from "./styles.module.css";
import { useState } from "react";

function LoginForm({ login }) {
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    login(data.username);
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Sign in</h2>

      <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
        <input
          className={styles.input}
          placeholder="User name"
          {...register("username", { required: true })}
        />
        {errors.username && (
          <span className={styles.error}>Enter your name</span>
        )}

        {/* Password + toggle */}
        <div className={styles.passwordWrapper}>
          <input
            type={showPassword ? "text" : "password"}
            className={styles.input}
            placeholder="Пароль"
            {...register("password", { required: true, minLength: 4 })}
          />

          {/* Иконка-глаз */}
          <button
            type="button"
            className={styles.eyeButton}
            onClick={() => setShowPassword((prev) => !prev)}
          >
            {showPassword ? "🙈" : "👁️"}
          </button>
        </div>

        {errors.password && (
          <span className={styles.error}>
            Enter your password (min. 4 symbols)
          </span>
        )}

        <button className={styles.button} type="submit">
          Log in
        </button>
      </form>
    </div>
  );
}

export default connect(null, { login })(LoginForm);
