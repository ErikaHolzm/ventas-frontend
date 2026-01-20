<template>
  <div class="login-container">
    <div class="login-card">
      <h1 class="login-title">Iniciar Sesión</h1>
      <p class="login-subtitle">Accede al sistema de ventas</p>

      <form @submit.prevent="isRegister ? handleRegister() : handleLogin()" class="login-form">

  <!-- Nombre SOLO si está en modo registro -->
  <div class="form-group" v-if="isRegister">
    <label for="nombre">Nombre</label>
    <input
      id="nombre"
      v-model="nombre"
      type="text"
      placeholder="Tu nombre"
      required
    />
  </div>

  <div class="form-group">
    <label for="email">Email</label>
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

  <!-- BOTÓN PRINCIPAL -->
  <button class="btn-login" type="submit">
    {{ isRegister ? "Crear Cuenta" : "Entrar" }}
  </button>

  <!-- ERROR -->
  <p class="login-error" v-if="errorMessage">{{ errorMessage }}</p>

  <!-- BOTÓN CAMBIO LOGIN/REGISTRO -->
  <p
    style="margin-top: 12px; cursor: pointer; color: #b91c1c; font-weight:600;"
    @click="toggleForm"
  >
    {{ isRegister ? "¿Ya tienes cuenta? Inicia sesión" : "¿No tienes cuenta? Regístrate" }}
  </p>

</form>

    </div>
  </div>
</template>

<script>
import axios from "axios";

export default {
  name: "Login",

  data() {
    return {
      email: "",
      password: "",
      nombre: "",
      errorMessage: "",
      isRegister: false
    };
  },

  methods: {

    toggleForm() {
      this.isRegister = !this.isRegister;
      this.errorMessage = "";
    },

        async handleLogin() {
      this.errorMessage = "";

      try {
        const res = await axios.post("http://localhost:3000/api/usuarios/login", {
          email: this.email,
          contrasena: this.password
        });

        localStorage.setItem("token", res.data.token);
        localStorage.setItem("user", JSON.stringify(res.data.usuario));
        localStorage.setItem("rol", res.data.usuario.rol);

        const rol = res.data.usuario.rol;

        if (rol === "admin") {
      this.$router.push("/admin");
        } else if (rol === "cajero") {
      this.$router.push("/cajero");
        } else {
      this.$router.push("/inicio");
        }

      } catch (error) {
    this.errorMessage = error.response?.data?.mensaje || "Error en login";
      }
    },


    async handleRegister() {
      this.errorMessage = "";

      try {
        await axios.post("http://localhost:3000/api/usuarios", {
          nombre: this.nombre,
          email: this.email,
          contrasena: this.password
        });

        alert("Usuario creado correctamente");

        this.isRegister = false;
        this.password = "";

      } catch (error) {
        this.errorMessage = error.response?.data?.mensaje || "Error al registrarse";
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
