<template>
  <main class="panel">
    <header class="top">
      <div class="who">
        <h1 class="title">Panel de Cajero</h1>
        <p class="sub">
          {{ nombreMostrado }} · <span class="role">Cajero</span>
        </p>
      </div>

      <div class="actions">
        <button class="btn light" @click="goVentas">Ir a Ventas</button>
        <button class="btn danger" @click="logout">Cerrar sesión</button>
      </div>
    </header>

    <section class="grid">
      
      <article class="card">
        <h2 class="cardTitle">Estado del turno</h2>

        <div class="row">
          <span class="label">Estado</span>
          <span class="pill ok">Activo</span>
        </div>

        <div class="row">
          <span class="label">Fecha</span>
          <span class="value">{{ fechaHoy }}</span>
        </div>

        <div class="row">
          <span class="label">Hora</span>
          <span class="value">{{ horaAhora }}</span>
        </div>
      </article>

      
      <article class="card">
        <h2 class="cardTitle">Resumen rápido</h2>

        <p v-if="loadingResumen" class="info">Cargando resumen...</p>
        <p v-if="errorResumen" class="error">{{ errorResumen }}</p>

        <div v-if="!loadingResumen && !errorResumen" class="kpis">
          <div class="kpi">
            <span class="kpiLabel">Ventas</span>
            <span class="kpiValue">{{ resumen.ventas }}</span>
          </div>

          <div class="kpi">
            <span class="kpiLabel">Total cobrado</span>
            <span class="kpiValue">$ {{ resumen.total.toFixed(2) }}</span>
          </div>
        </div>

        <button class="btn light full" @click="cargarResumen" :disabled="loadingResumen">
          {{ loadingResumen ? "Actualizando..." : "Actualizar resumen" }}
        </button>
      </article>

      
      <article class="card">
        <h2 class="cardTitle">Accesos rápidos</h2>

        <button class="btn primary full" @click="goVentas">
          Nueva venta
        </button>

        <button class="btn light full" @click="volver">
          Volver
        </button>
      </article>
    </section>
  </main>
</template>

<script>
import axios from "axios";

export default {
  name: "CajeroPanel",

  data() {
    return {
      resumen: { ventas: 0, total: 0 },
      loadingResumen: false,
      errorResumen: ""
    };
  },

  async mounted() {
    await this.cargarResumen();
  },

  computed: {
    nombreMostrado() {
      const raw = localStorage.getItem("user");
      if (!raw) return "Usuario";

      try {
        const u = JSON.parse(raw);
        return u.nombre || u.name || u.email || "Usuario";
      } catch {
        return "Usuario";
      }
    },

    fechaHoy() {
      return new Date().toLocaleDateString();
    },

    horaAhora() {
      return new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
      });
    }
  },

  methods: {
    goVentas() {
      this.$router.push("/inicio");
    },

    volver() {
      if (window.history.length > 1) this.$router.back();
      else this.$router.push("/inicio");
    },

    logout() {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      localStorage.removeItem("rol");
      this.$router.push("/login");
    },

    async cargarResumen() {
      this.loadingResumen = true;
      this.errorResumen = "";

      try {
        const token = localStorage.getItem("token");
        if (!token) {
          this.$router.push("/login");
          return;
        }

        const res = await axios.get(
          "http://localhost:3000/api/pedidos/resumen/dia",
          { headers: { Authorization: `Bearer ${token}` } }
        );

        this.resumen.ventas = Number(res.data?.ventas ?? 0);
        this.resumen.total = Number(res.data?.total ?? 0);
      } catch (error) {
        console.log("Error resumen cajero:", error);
        this.errorResumen = error.response?.data?.mensaje || "Error cargando resumen";
      } finally {
        this.loadingResumen = false;
      }
    }
  }
};
</script>

<style scoped>
.panel {
  min-height: 100vh;
  background: #f3f4f6;
  padding: 16px;
  box-sizing: border-box;
}

.top {
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 16px;
  padding: 14px 16px;
  display: flex;
  gap: 12px;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.08);
}

.title {
  margin: 0;
  font-size: 1.2rem;
  color: #111827;
}

.sub {
  margin: 4px 0 0;
  color: #6b7280;
  font-size: 0.9rem;
}

.role {
  color: #b91c1c;
  font-weight: 700;
}

.actions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  justify-content: flex-end;
}

.grid {
  margin-top: 14px;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.card {
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 16px;
  padding: 14px 16px;
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.08);
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.cardTitle {
  margin: 0;
  font-size: 0.95rem;
  color: #111827;
  font-weight: 700;
}

.row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.label {
  color: #6b7280;
  font-size: 0.9rem;
}

.value {
  color: #111827;
  font-weight: 600;
}

.pill {
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 0.85rem;
  font-weight: 700;
}

.ok {
  background: #dcfce7;
  color: #166534;
}

.kpis {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.kpi {
  border: 1px solid #e5e7eb;
  background: #f9fafb;
  border-radius: 14px;
  padding: 10px 12px;
}

.kpiLabel {
  display: block;
  color: #6b7280;
  font-size: 0.85rem;
}

.kpiValue {
  display: block;
  margin-top: 4px;
  color: #b91c1c;
  font-weight: 800;
  font-size: 1.1rem;
}

.info {
  color: #374151;
  font-weight: 700;
}

.error {
  color: #b91c1c;
  font-weight: 800;
}

.btn {
  border: none;
  border-radius: 999px;
  padding: 10px 14px;
  cursor: pointer;
  font-weight: 700;
  font-size: 0.9rem;
  transition: transform 0.08s ease, background 0.15s ease;
}

.btn:active {
  transform: translateY(1px);
}

.primary {
  background: #b91c1c;
  color: white;
}

.primary:hover {
  background: #991b1b;
}

.light {
  background: #e5e7eb;
  color: #111827;
}

.light:hover {
  background: #d1d5db;
}

.danger {
  background: #111827;
  color: white;
}

.danger:hover {
  background: #0b1220;
}

.full {
  width: 100%;
}

@media (max-width: 980px) {
  .grid {
    grid-template-columns: 1fr;
  }

  .top {
    flex-direction: column;
    align-items: flex-start;
  }

  .actions {
    width: 100%;
    justify-content: flex-start;
  }
}
</style>
