<template>
  <div class="admin-container">
    <div class="admin-card">
      <h1 class="admin-title">Usuarios</h1>
      <p class="admin-subtitle">Lista de usuarios registrados</p>

      <p v-if="loading" class="info">Cargando...</p>
      <p v-if="errorMessage" class="error">{{ errorMessage }}</p>

      <div v-if="!loading && usuarios.length" class="list">
        <div class="row header">
          <span>Nombre</span>
          <span>Email</span>
          <span>Rol</span>
          <span>Acciones</span>
        </div>

        <div class="row" v-for="u in usuarios" :key="u.id">
          <span>{{ u.nombre }}</span>
          <span class="muted">{{ u.email }}</span>
          <select
            class="role-select"
            :disabled="u.id === myId"
            :value="u.rol || 'cajero'"
            @change="cambiarRol(u.id, $event.target.value)"
          >
            <option value="admin">admin</option>
            <option value="cajero">cajero</option>
            <option value="empleado">empleado</option>
            <option value="cocina">cocina</option>
          </select>


          <button
            class="btn-small"
            :disabled="u.id === myId"
            @click="desactivarUsuario(u.id)"
          >
            {{ u.id === myId ? "No disponible" : "Desactivar" }}
          </button>
        </div>
      </div>

      <p v-if="!loading && !usuarios.length && !errorMessage" class="info">
        No hay usuarios para mostrar.
      </p>

      <div class="admin-footer">
        <button class="btn-ghost" @click="$router.push('/admin')">
          Volver
        </button>
        <button class="btn-logout" @click="logout">
          Cerrar sesión
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import axios from "axios";

export default {
  name: "Usuarios",

  data() {
    return {
      usuarios: [],
      loading: false,
      errorMessage: ""
    };
  },

  computed: {
    myId() {
      const user = JSON.parse(localStorage.getItem("user") || "{}");
      return user.id;
    }
  },

  async mounted() {
    await this.cargarUsuarios();
  },

  methods: {
    async cargarUsuarios() {
      this.loading = true;
      this.errorMessage = "";

      try {
        const token = localStorage.getItem("token");

        const res = await axios.get("http://localhost:3000/api/usuarios", {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        this.usuarios = res.data;
      } catch (error) {
        this.errorMessage =
          error.response?.data?.mensaje || "Error cargando usuarios";
      } finally {
        this.loading = false;
      }
    },

    logout() {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      localStorage.removeItem("rol");
      this.$router.push("/login");
    },

    async desactivarUsuario(id) {
       
      if (id === this.myId) return;

       
      const ok = confirm("¿Seguro que querés desactivar este usuario?");
      if (!ok) return;

      try {
        const token = localStorage.getItem("token");

        await axios.patch(
          `http://localhost:3000/api/usuarios/${id}/desactivar`,
          null,
          {
            headers: { Authorization: `Bearer ${token}` }
          }
        );

        await this.cargarUsuarios();
      } catch (error) {
        this.errorMessage =
          error.response?.data?.mensaje || "Error desactivando usuario";
      }
    },
        async cambiarRol(id, nuevoRol) {
       
      if (id === this.myId) return;

      try {
        const token = localStorage.getItem("token");

        await axios.put(
          `http://localhost:3000/api/usuarios/${id}/rol`,
          { rol: nuevoRol },
          { headers: { Authorization: `Bearer ${token}` } }
        );

        await this.cargarUsuarios();
      } catch (error) {
        this.errorMessage =
          error.response?.data?.mensaje || "Error cambiando rol";
      }
    }

  }
  
};
</script>

<style scoped>
 
.admin-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: #f3f4f6;
  padding: 20px;
  box-sizing: border-box;
}

.admin-card {
  background: #ffffff;
  padding: 30px 26px;
  border-radius: 18px;
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.12);
  width: 100%;
  max-width: 720px;
  text-align: center;
}

.admin-title {
  font-size: 1.6rem;
  font-weight: 700;
  color: #111827;
  margin-bottom: 4px;
}

.admin-subtitle {
  font-size: 0.95rem;
  color: #6b7280;
  margin-bottom: 18px;
}

.info {
  color: #374151;
  font-weight: 600;
}

.error {
  color: #b91c1c;
  font-weight: 700;
  margin-bottom: 10px;
}

.list {
  text-align: left;
  border: 1px solid #e5e7eb;
  border-radius: 14px;
  overflow: hidden;
  margin-top: 10px;
}

.row {
  display: grid;
  grid-template-columns: 1.1fr 1.6fr 0.7fr auto;
  gap: 10px;
  padding: 12px 14px;
  border-bottom: 1px solid #e5e7eb;
  align-items: center;
}

.row:last-child {
  border-bottom: none;
}

.row.header {
  background: #f9fafb;
  font-weight: 700;
  color: #111827;
}

.muted {
  color: #6b7280;
  word-break: break-word;
}

.badge {
  justify-self: start;
  background: #fee2e2;
  color: #b91c1c;
  border: 1px solid #fecaca;
  padding: 4px 10px;
  border-radius: 999px;
  font-weight: 700;
  font-size: 0.85rem;
}

.btn-small {
  padding: 8px 12px;
  border-radius: 999px;
  border: 1px solid #fecaca;
  background: #fee2e2;
  color: #b91c1c;
  font-weight: 700;
  cursor: pointer;
  white-space: nowrap;
}

.btn-small:hover {
  background: #fecaca;
}

.btn-small:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.admin-footer {
  display: flex;
  gap: 12px;
  margin-top: 16px;
}

.btn-ghost,
.btn-logout {
  width: 100%;
  padding: 12px;
  border-radius: 999px;
  border: none;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s, transform 0.1s, box-shadow 0.2s;
}

.btn-ghost {
  background: #ffffff;
  color: #111827;
  border: 1px solid #d1d5db;
}

.btn-ghost:hover {
  background: #f9fafb;
  transform: translateY(-1px);
}

.btn-logout {
  background: #fee2e2;
  color: #b91c1c;
  border: 1px solid #fecaca;
}

.btn-logout:hover {
  background: #fecaca;
  transform: translateY(-1px);
}
.role-select {
  justify-self: start;
  padding: 6px 10px;
  border-radius: 999px;
  border: 1px solid #fecaca;
  background: #fee2e2;
  color: #b91c1c;
  font-weight: 700;
  font-size: 0.85rem;
  outline: none;
  cursor: pointer;
}

.role-select:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}


@media (max-width: 520px) {
  .admin-card {
    padding: 24px;
  }

  .row {
    grid-template-columns: 1fr;
    gap: 6px;
  }

  .btn-small {
    width: fit-content;
  }
}
</style>
