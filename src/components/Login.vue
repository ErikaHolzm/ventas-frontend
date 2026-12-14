<template>
  <div class="login-container">
    <div class="login-card">
      <h1 class="login-title">Iniciar Sesión</h1>
      <p class="login-subtitle">Accede al sistema de ventas</p>

      <form @submit.prevent="isRegister ? handleRegister() : handleLogin()" class="login-form">

  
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
      placeholder="nombre@ejemplo.com"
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
    {{ isRegister ? "Crear Cuenta" : "Entrar" }}
  </button>

  
  <p class="login-error" v-if="errorMessage">{{ errorMessage }}</p>

  
  <p
    style="margin-top: 12px; cursor: pointer; color: #b91c1c; font-weight:600;"
    @click="toggleForm"
  >
    {{ isRegister ? "¿Ya tienes cuenta? Inicia sesión" : "¿No tienes cuenta? Regístrate" }}
  </p>

</form>

      <!-- Demo pública: entrar con un clic con cada rol -->
      <div class="demo" v-if="!isRegister">
        <p class="demo-titulo">Probar la demo como</p>
        <div class="demo-botones">
          <button
            v-for="cuenta in cuentasDemo"
            :key="cuenta.email"
            type="button"
            class="demo-btn"
            @click="entrarComo(cuenta)"
          >
            {{ cuenta.rol }}
          </button>
        </div>
        <p class="demo-nota">Admin ve reportes y productos, cajero cobra pedidos y cocina los prepara.</p>
      </div>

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
      isRegister: false,
      cuentasDemo: [
        { rol: "Admin", email: "admin.demo@example.com", password: "AdminDemo-2026" },
        { rol: "Cajero", email: "cajero.demo@example.com", password: "CajeroDemo-2026" },
        { rol: "Cocina", email: "cocina.demo@example.com", password: "CocinaDemo-2026" }
      ]
    };
  },

  methods: {

    entrarComo(cuenta) {
      this.email = cuenta.email;
      this.password = cuenta.password;
      this.handleLogin();
    },

    toggleForm() {
      this.isRegister = !this.isRegister;
      this.errorMessage = "";
    },

        async handleLogin() {
      this.errorMessage = "";

      try {
        const res = await axios.post("/api/usuarios/login", {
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
          } else if (rol === "cocina") {
            this.$router.push("/cocina");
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
        await axios.post("/api/usuarios", {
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

.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background: #f3f4f6;
  padding: 20px;
  box-sizing: border-box;
}


.login-card {
  background: #ffffff;
  padding: 30px 26px;
  border-radius: 18px;
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.12);
  width: 100%;
  max-width: 380px;
  text-align: center;
}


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


.demo {
  margin-top: 22px;
  padding-top: 18px;
  border-top: 1px solid #e5e7eb;
}

.demo-titulo {
  margin: 0 0 10px;
  font-size: 0.85rem;
  color: #374151;
  font-weight: 600;
}

.demo-botones {
  display: flex;
  gap: 8px;
}

.demo-btn {
  flex: 1;
  padding: 9px 0;
  border-radius: 999px;
  border: 1px solid #d1d5db;
  background: #ffffff;
  color: #111827;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: border-color 0.2s, color 0.2s;
}

.demo-btn:hover {
  border-color: #b91c1c;
  color: #b91c1c;
}

.demo-nota {
  margin: 10px 0 0;
  font-size: 0.78rem;
  color: #6b7280;
}

@media (max-width: 480px) {
  .login-card {
    padding: 24px;
  }
}
</style>
