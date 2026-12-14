<template>
  <div class="cocina-container">
    <div class="cocina-card">
      <div class="top">
        <div>
          <h1 class="title">Cocina</h1>
          <p class="subtitle">Pedidos pendientes y en proceso</p>
        </div>

        <div class="actions">
          <button class="btn-ghost" @click="cargarPedidos">Actualizar</button>
          <button class="btn-logout" @click="logout">Cerrar sesión</button>
        </div>
      </div>

      <p v-if="loading" class="info">Cargando...</p>
      <p v-if="errorMessage" class="error">{{ errorMessage }}</p>

      <div v-if="!loading && !errorMessage && pedidos.length === 0" class="info">
        No hay pedidos pendientes.
      </div>

      <div v-if="!loading && pedidos.length" class="grid">
        <div v-for="p in pedidos" :key="p.id" class="pedido">
          <div class="pedido-head">
            <div>
              <div class="pedido-title">Pedido #{{ p.id }}</div>
              <div class="pedido-meta">
                Total: <b>${{ Number(p.total).toLocaleString("es-UY") }}</b>
              </div>
              <div class="pedido-meta">Estado: <span class="badge">{{ p.estado === "en_proceso" ? "en preparación" : p.estado }}</span></div>
            </div>

            <button class="btn-small" @click="verDetalle(p.id)">
              Ver detalle
            </button>
          </div>

          <div v-if="detalleId === p.id" class="detalle">
            <p v-if="detalleLoading" class="info">Cargando detalle...</p>

            <ul v-else class="items">
              <li v-for="it in detalleItems" :key="it.producto_id">
                {{ it.producto }} — x{{ it.cantidad }} — ${{ Number(it.subtotal).toLocaleString("es-UY") }}
              </li>
            </ul>
          </div>

          <div class="pedido-actions">
            <button
              class="btn"
              :disabled="p.estado !== 'pendiente'"
              @click="cambiarEstado(p.id, 'en_proceso')"
            >
              Empezar a preparar
            </button>

            <button
              class="btn primary"
              :disabled="p.estado === 'entregado'"
              @click="cambiarEstado(p.id, 'entregado')"
            >
              Marcar entregado
            </button>

            <button
              class="btn danger"
              @click="cambiarEstado(p.id, 'cancelado')"
            >
              Cancelar
            </button>
          </div>
        </div>
      </div>

      <div class="footer">
        <button class="btn-ghost" @click="$router.push('/inicio')">Volver a Inicio</button>
      </div>
    </div>
  </div>
</template>

<script>

import axios from "axios";

export default {
  name: "CocinaPanel",

  data() {
    return {
      pedidos: [],
      loading: false,
      errorMessage: "",

      detalleId: null,
      detalleItems: [],
      detalleLoading: false
    };
  },

  async mounted() {
    await this.cargarPedidos();
  },

  methods: {
    token() {
      return localStorage.getItem("token");
    },

    async cargarPedidos() {
      this.loading = true;
      this.errorMessage = "";
     
      const token = this.token();
      if (!token) {
        this.errorMessage = "No hay token. Iniciá sesión de nuevo.";
        this.loading = false;
        this.$router.push("/login");
        return;
      }

      try {
        const token = this.token();
        const res = await axios.get("/api/pedidos", {
          headers: { Authorization: `Bearer ${token}` }
        });

        this.pedidos = Array.isArray(res.data) ? res.data : [];
      } catch (e) {
        console.log("ERROR pedidos:", e);
        console.log("RESPUESTA:", e.response);

        this.errorMessage =
            e.response?.data?.mensaje ||
            `Error cargando pedidos (${e.response?.status || "sin status"})`;
        } finally {
        this.loading = false;
        }


    },

    async verDetalle(pedidoId) {
      // toggle
      if (this.detalleId === pedidoId) {
        this.detalleId = null;
        this.detalleItems = [];
        return;
      }

      this.detalleId = pedidoId;
      this.detalleLoading = true;
      this.detalleItems = [];

      try {
        const token = this.token();
        const res = await axios.get(`/api/pedidos/${pedidoId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });

        this.detalleItems = res.data?.items || [];
      } catch (e) {
        this.errorMessage = e.response?.data?.mensaje || "Error cargando detalle";
      } finally {
        this.detalleLoading = false;
      }
    },

    async cambiarEstado(pedidoId, estado) {
      try {
        const token = this.token();

        await axios.put(
          `/api/pedidos/${pedidoId}/estado`,
          { estado },
          { headers: { Authorization: `Bearer ${token}` } }
        );

        // refrescar lista (para ver estado nuevo)
        await this.cargarPedidos();
      } catch (e) {
        alert(e.response?.data?.mensaje || "Error cambiando estado");
      }
    },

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
.cocina-container{
  min-height:100vh;
  background:#f3f4f6;
  padding:20px;
  box-sizing:border-box;
  display:flex;
  justify-content:center;
  align-items:flex-start;
}

.cocina-card{
  width:100%;
  max-width:980px;
  background:#fff;
  border-radius:18px;
  padding:22px;
  box-shadow:0 8px 24px rgba(15,23,42,.12);
  box-sizing:border-box;
}

.top{
  display:flex;
  justify-content:space-between;
  align-items:flex-start;
  gap:12px;
  border-bottom:1px solid #e5e7eb;
  padding-bottom:12px;
}

.title{ margin:0; font-size:1.4rem; }
.subtitle{ margin:6px 0 0; color:#6b7280; }

.actions{
  display:flex;
  gap:10px;
  flex-wrap:wrap;
  justify-content:flex-end;
}

.info{ color:#374151; font-weight:600; margin:12px 0; }
.error{ color:#b91c1c; font-weight:800; margin:12px 0; }

.grid{
  margin-top:14px;
  display:grid;
  grid-template-columns:1fr;
  gap:12px;
}

.pedido{
  border:1px solid #e5e7eb;
  border-radius:14px;
  padding:14px;
  background:#f9fafb;
}

.pedido-head{
  display:flex;
  justify-content:space-between;
  gap:10px;
  align-items:flex-start;
}

.pedido-title{ font-weight:800; color:#111827; }
.pedido-meta{ color:#374151; font-size:.9rem; margin-top:4px; }

.badge{
  display:inline-block;
  padding:3px 10px;
  border-radius:999px;
  background:#fee2e2;
  border:1px solid #fecaca;
  color:#b91c1c;
  font-weight:800;
  font-size:.8rem;
}

.detalle{ margin-top:10px; }
.items{ margin:8px 0 0; padding-left:18px; }

.pedido-actions{
  display:flex;
  flex-wrap:wrap;
  gap:10px;
  margin-top:12px;
}

.btn{
  padding:10px 12px;
  border-radius:999px;
  border:1px solid #d1d5db;
  background:#fff;
  cursor:pointer;
  font-weight:700;
}

.btn:disabled{
  opacity:.5;
  cursor:not-allowed;
}

.primary{
  background:#b91c1c;
  color:#fff;
  border:none;
}

.danger{
  background:#fee2e2;
  color:#b91c1c;
  border:1px solid #fecaca;
}

.btn-small{
  padding:8px 12px;
  border-radius:999px;
  border:1px solid #d1d5db;
  background:#fff;
  cursor:pointer;
  font-weight:700;
}

.btn-ghost{
  padding:10px 12px;
  border-radius:999px;
  border:1px solid #d1d5db;
  background:#fff;
  cursor:pointer;
  font-weight:700;
}

.btn-logout{
  padding:10px 12px;
  border-radius:999px;
  border:1px solid #fecaca;
  background:#fee2e2;
  color:#b91c1c;
  cursor:pointer;
  font-weight:800;
}

.footer{
  margin-top:16px;
  display:flex;
  justify-content:flex-start;
}

@media (max-width:600px){
  .top{ flex-direction:column; }
  .actions{ justify-content:flex-start; width:100%; }
  .btn-ghost,.btn-logout{ width:100%; }
  .pedido-head{ flex-direction:column; align-items:stretch; }
  .btn-small{ width:100%; }
  .pedido-actions .btn{ width:100%; }
}
</style>
