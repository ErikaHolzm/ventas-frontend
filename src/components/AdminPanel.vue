<template>
  <div class="admin-container">
    <div class="admin-card">
      <h1 class="admin-title">Panel Admin</h1>
      <p class="admin-subtitle">Gestión del sistema de ventas</p>

      <div class="admin-actions">
        <button class="btn-primary" @click="$router.push('/usuarios')">
          Usuarios
        </button>

        <button class="btn-secondary" @click="$router.push('/productos')">
          Productos
        </button>

        <button class="btn-secondary" @click="$router.push('/reportes')">
          Reportes
        </button>
      </div>

      <div class="admin-footer">
        <button class="btn-ghost" @click="$router.push('/inicio')">
          Volver al POS
        </button>

        <button class="btn-logout" @click="logout">
          Cerrar sesión
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "AdminPanel",
  methods: {
    logout() {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      localStorage.removeItem("rol");
      this.$router.push("/login");
    }
  }
};
</script>

<style scoped>
/* Contenedor general (igual vibe que login) */
.admin-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: #f3f4f6;
  padding: 20px;
  box-sizing: border-box;
}

/* Tarjeta */
.admin-card {
  background: #ffffff;
  padding: 30px 26px;
  border-radius: 18px;
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.12);
  width: 100%;
  max-width: 520px;
  text-align: center;
}

/* Títulos */
.admin-title {
  font-size: 1.6rem;
  font-weight: 700;
  color: #111827;
  margin-bottom: 4px;
}

.admin-subtitle {
  font-size: 0.95rem;
  color: #6b7280;
  margin-bottom: 22px;
}

/* Acciones principales */
.admin-actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-bottom: 18px;
}

/* Botones base */
.btn-primary,
.btn-secondary,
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

/* Principal (rojo como login) */
.btn-primary {
  background: #b91c1c;
  color: #ffffff;
  box-shadow: 0 6px 18px rgba(185, 28, 28, 0.35);
}

.btn-primary:hover {
  background: #991b1b;
  transform: translateY(-2px);
}

/* Secundario (gris elegante) */
.btn-secondary {
  background: #111827;
  color: #ffffff;
  box-shadow: 0 6px 18px rgba(17, 24, 39, 0.18);
}

.btn-secondary:hover {
  background: #0b1220;
  transform: translateY(-2px);
}

/* Footer */
.admin-footer {
  display: flex;
  gap: 12px;
  margin-top: 10px;
}

/* Botón ghost */
.btn-ghost {
  background: #ffffff;
  color: #111827;
  border: 1px solid #d1d5db;
}

.btn-ghost:hover {
  background: #f9fafb;
  transform: translateY(-1px);
}

/* Logout (rojo pero más suave) */
.btn-logout {
  background: #fee2e2;
  color: #b91c1c;
  border: 1px solid #fecaca;
}

.btn-logout:hover {
  background: #fecaca;
  transform: translateY(-1px);
}

/* Responsive */
@media (max-width: 520px) {
  .admin-card {
    padding: 24px;
  }

  .admin-actions {
    grid-template-columns: 1fr; /* botones uno debajo del otro */
  }

  .admin-footer {
    flex-direction: column;
  }
}
</style>

