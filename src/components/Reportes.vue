<template>
  <div class="admin-container">
    <div class="admin-card">
      <h1 class="admin-title">Reportes</h1>
      <p class="admin-subtitle">Resumen de ventas</p>

      <div class="cards">
        <div class="card">
          <div class="card-top">
            <h2 class="card-title">Ventas del día</h2>
            <button class="btn-small" @click="cargarVentasDelDia" :disabled="loading">
              {{ loading ? "Cargando..." : "Actualizar" }}
            </button>
          </div>

          <p v-if="errorMessage" class="error">{{ errorMessage }}</p>

          <div v-else class="big-number">
            $ {{ totalDelDia }}
          </div>

          <p class="muted">
            Solo cuenta pedidos entregados (según tu backend).
          </p>
        </div>

        <!-- 🔜 Acá después agregamos:
             - Ventas por rango de fechas
             - Top productos
             - Cantidad de pedidos del día
        -->
      </div>

      <div class="admin-footer">
        <button class="btn-ghost" @click="$router.push('/admin')">
          Volver
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import axios from "axios";

export default {
  name: "Reportes",
  data() {
    return {
      totalDelDia: 0,
      loading: false,
      errorMessage: ""
    };
  },

  async mounted() {
    await this.cargarVentasDelDia();
  },

  methods: {
    async cargarVentasDelDia() {
      this.loading = true;
      this.errorMessage = "";

      try {
        const token = localStorage.getItem("token");

        const res = await axios.get(
          "http://localhost:3000/api/productos/reportes/ventas-dia",
          { headers: { Authorization: `Bearer ${token}` } }
        );

        // backend: { total_del_dia: number }
        this.totalDelDia = Number(res.data?.total_del_dia || 0);
      } catch (error) {
        this.errorMessage =
          error.response?.data?.mensaje || "Error cargando reporte";
      } finally {
        this.loading = false;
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
  max-width: 980px;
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
  margin-bottom: 12px;
}

.cards {
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
  margin-top: 14px;
  text-align: left;
}

.card {
  border: 1px solid #e5e7eb;
  border-radius: 16px;
  padding: 14px;
  background: #fff;
}

.card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 10px;
}

.card-title {
  font-size: 1.05rem;
  font-weight: 800;
  color: #111827;
  margin: 0;
}

.big-number {
  font-size: 2rem;
  font-weight: 900;
  color: #b91c1c;
  margin: 6px 0 4px;
}

.muted {
  color: #6b7280;
  font-weight: 600;
  margin: 0;
}

.error {
  color: #b91c1c;
  font-weight: 800;
  margin: 10px 0;
}

.btn-small {
  padding: 8px 12px;
  border-radius: 999px;
  border: 1px solid #fecaca;
  background: #fee2e2;
  color: #b91c1c;
  font-weight: 800;
  cursor: pointer;
  white-space: nowrap;
}

.btn-small:hover {
  background: #fecaca;
}

.btn-small:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.admin-footer {
  display: flex;
  gap: 12px;
  margin-top: 16px;
}

.btn-ghost {
  width: 100%;
  padding: 12px;
  border-radius: 999px;
  border: 1px solid #d1d5db;
  background: #ffffff;
  cursor: pointer;
  font-weight: 600;
}

.btn-ghost:hover {
  background: #f9fafb;
}

@media (max-width: 520px) {
  .admin-card {
    padding: 24px;
  }
}
</style>
