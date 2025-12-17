<template>
  <div class="login-container">
    <div class="login-card">
      <h1 class="login-title">Iniciar Sesión</h1>
      <p class="login-subtitle">Accede al sistema de ventas</p>

      <form @submit.prevent="handleLogin" class="login-form">

        <div class="form-group">
          <label for="email">Usuario o Email</label>
          <input
            id="email"
            v-model="email"
            type="text"
            placeholder="ej: empleado1"
            required
          />
        </div>

        <div class="form-group">
          <label for="password">Contraseña</label>
          <input
            id="password"
            v-model="password"
            type="password"
            placeholder="••••••••"
            required
          />
        </div>

        <button class="btn-login" type="submit">
          Entrar
        </button>

        <p class="login-error" v-if="errorMessage">{{ errorMessage }}</p>

      </form>
    </div>
  </div>
</template>

<script>
// 👉 Cuando conectes backend, descomentar:
// import axios from "axios";

export default {
  name: "Login",

  data() {
    return {
      email: "",
      password: "",
      errorMessage: ""
    };
  },

  methods: {
    async handleLogin() {
      this.errorMessage = "";

      // ---------------------------
      // Ejemplo de envío a backend:
      // ---------------------------
      //
      // try {
      //   const res = await axios.post("http://TU_BACKEND_URL/login", {
      //     email: this.email,
      //     password: this.password
      //   });
      //
      //   // guardar token o rol:
      //   localStorage.setItem("token", res.data.token);
      //   localStorage.setItem("role", res.data.role);
      //
      //   this.$router.push("/inicio");
      //
      // } catch (error) {
      //   this.errorMessage = "Credenciales incorrectas";
      // }
      // ---------------------------

      // 👇 Por ahora: login simulado
      if (this.email === "admin" && this.password === "1234") {
        localStorage.setItem("role", "admin");
        this.$router.push("/inicio");
      } else if (this.email === "empleado" && this.password === "1234") {
        localStorage.setItem("role", "empleado");
        this.$router.push("/inicio");
      } else {
        this.errorMessage = "Usuario o contraseña incorrectos";
      }
    }
  }
};
</script>

<style scoped>
/* Contenedor general */
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background: #f3f4f6;
  padding: 20px;
  box-sizing: border-box;
}

/* Tarjeta */
.login-card {
  background: #ffffff;
  padding: 30px 26px;
  border-radius: 18px;
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.12);
  width: 100%;
  max-width: 380px;
  text-align: center;
}

/* Títulos */
.login-title {
  font-size: 1.6rem;
  font-weight: 700;
  color: #111827;
  margin-bottom: 4px;
}

.login-subtitle {
  font-size: 0.9rem;
  color: #6b7280;
  margin-bottom: 20px;
}

/* Inputs */
.form-group {
  text-align: left;
  margin-bottom: 16px;
}

label {
  font-size: 0.85rem;
  color: #374151;
  margin-bottom: 4px;
  display: block;
}

input {
  width: 100%;
  padding: 10px 12px;
  border-radius: 12px;
  border: 1px solid #d1d5db;
  font-size: 1rem;
  outline: none;
  transition: border 0.2s;
}

input:focus {
  border-color: #b91c1c;
}

/* Botón Login */
.btn-login {
  width: 100%;
  padding: 12px;
  background: #b91c1c;
  color: #ffffff;
  border-radius: 999px;
  border: none;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s, transform 0.1s;
  box-shadow: 0 6px 18px rgba(185, 28, 28, 0.4);
}

.btn-login:hover {
  background: #991b1b;
  transform: translateY(-2px);
}

.login-error {
  margin-top: 14px;
  font-size: 0.85rem;
  color: #b91c1c;
  font-weight: 600;
}

/* Responsive */
@media (max-width: 480px) {
  .login-card {
    padding: 24px;
  }
}
</style>
