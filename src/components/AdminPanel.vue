<template>
  <main class="admin">
    <header class="top">
      <div>
        <h1 class="title">Panel Admin</h1>
        <p class="sub">
          {{ vista === "reporte" ? "Reporte del día" : "Productos" }}
        </p>
      </div>

      <div class="actions">
        <button class="btn light" @click="irAVentas">
          Ir a Ventas
        </button>

        <button class="btn light" @click="mostrarProductos">
          Productos
        </button>

        <button class="btn light" @click="vista = 'reporte'">
          Reporte
        </button>

        <button
          v-if="vista === 'reporte'"
          class="btn light"
          @click="cargarReporte"
          :disabled="loading"
        >
          {{ loading ? "Actualizando..." : "Actualizar reporte" }}
        </button>

        <button
          v-else
          class="btn light"
          @click="cargarProductos"
          :disabled="loadingProductos"
        >
          {{ loadingProductos ? "Actualizando..." : "Actualizar productos" }}
        </button>

        <button class="btn danger" @click="logout">
          Cerrar sesión
        </button>
      </div>
    </header>

    <section class="grid">
      <article class="card">
        
        <template v-if="vista === 'reporte'">
          <h2 class="cardTitle">Reporte del día</h2>

          <p v-if="loading" class="info">Cargando reporte...</p>
          <p v-if="error" class="error">{{ error }}</p>

          <div v-if="!loading && !error" class="report">
            <div class="line">
              <span class="label">Fecha</span>
              <span class="value">{{ reporte.fecha }}</span>
            </div>

            <div class="kpis">
              <div class="kpi">
                <span class="kpiLabel">Pedidos (hoy)</span>
                <span class="kpiValue">{{ reporte.total_pedidos }}</span>
              </div>

              <div class="kpi">
                <span class="kpiLabel">Cobrados</span>
                <span class="kpiValue">{{ reporte.pedidos_cobrados }}</span>
              </div>

              <div class="kpi">
                <span class="kpiLabel">Total de ventas</span>
                <span class="kpiValue">
                  $ {{ Number(reporte.ventas_cobradas).toFixed(2) }}
                </span>
              </div>

              <div class="kpi">
                <span class="kpiLabel">Entregados</span>
                <span class="kpiValue">{{ reporte.estados.entregado }}</span>
              </div>
            </div>

            <div class="sectionTitle">Por estado</div>
            <div class="kpis">
              <div class="kpi small">
                <span class="kpiLabel">Pendiente</span>
                <span class="kpiValue">{{ reporte.estados.pendiente }}</span>
              </div>
              <div class="kpi small">
                <span class="kpiLabel">En proceso</span>
                <span class="kpiValue">{{ reporte.estados.en_proceso }}</span>
              </div>
              <div class="kpi small">
                <span class="kpiLabel">Entregado</span>
                <span class="kpiValue">{{ reporte.estados.entregado }}</span>
              </div>
              <div class="kpi small">
                <span class="kpiLabel">Cancelado</span>
                <span class="kpiValue">{{ reporte.estados.cancelado }}</span>
              </div>
            </div>

            <div class="sectionTitle">Por método de pago</div>
            <div class="tabla">
              <div class="fila head">
                <span>Método</span>
                <span>Cant.</span>
                <span>Total</span>
              </div>

              <div class="fila" v-for="(v, k) in reporte.por_metodo" :key="k">
                <span class="metodo">{{ k }}</span>
                <span>{{ v.cantidad }}</span>
                <span>$ {{ Number(v.total).toFixed(2) }}</span>
              </div>
            </div>
          </div>
        </template>

        
        <template v-else>
          <h2 class="cardTitle">Productos</h2>

          <p v-if="loadingProductos" class="info">Cargando productos...</p>
          <p v-if="errorProductos" class="error">{{ errorProductos }}</p>

          
          <div class="prodForm">
            <div class="field">
              <label class="fLabel">Nombre</label>
              <input
                class="fInput"
                v-model="nuevo.nombre"
                placeholder="Ej: Hamburguesa completa"
              />
            </div>

            <div class="field">
              <label class="fLabel">Precio</label>
              <input
                class="fInput"
                v-model="nuevo.precio"
                type="number"
                step="0.01"
                placeholder="Ej: 250"
              />
            </div>

            <div class="field">
              <label class="fLabel">Categoría</label>
              <select class="fInput" v-model="nuevo.categoria_id">
                <option value="">Seleccioná una categoría</option>
                <option v-if="!categorias.length" disabled>
                  No hay categorías cargadas
                </option>
                <option v-for="c in categorias" :key="c.id" :value="c.id">
                  {{ c.nombre }}
                </option>
              </select>
            </div>

            <div class="field">
              <label class="fLabel">URL imagen</label>
              <input class="fInput" v-model="nuevo.imagen_url" placeholder="https://..." />
            </div>

            <button
              class="btn primary fullBtn"
              @click="agregarProducto"
              :disabled="loadingCrear"
            >
              {{ loadingCrear ? "Agregando..." : "Agregar producto" }}
            </button>
          </div>

          
          <div class="prodTableWrap" v-if="!loadingProductos">
            <div class="prodHead">
              <span>Nombre</span>
              <span>Precio</span>
              <span>Categoría</span>
              <span>Estado</span>
              <span class="right">Acción</span>
            </div>

            <p v-if="productos.length === 0" class="info">
              No hay productos.
            </p>

            <div class="prodRow" v-for="p in productos" :key="p.id">
              <span class="bold">{{ p.nombre }}</span>
              <span>$ {{ Number(p.precio).toFixed(2) }}</span>
              <span>{{ p.categoria || p.categoria_nombre || "—" }}</span>


              <span>
                <span class="pillState" :class="Number(p.activo) === 1 ? 'on' : 'off'">
                  {{ Number(p.activo) === 1 ? "Activo" : "Inactivo" }}
                </span>
              </span>

              <span class="right">
                <button class="btn light" @click="toggleActivo(p)" :disabled="p._loading">
                  {{ p._loading ? "..." : (Number(p.activo) === 1 ? "Desactivar" : "Activar") }}
                </button>
              </span>
            </div>
          </div>
        </template>
      </article>
    </section>
  </main>
</template>

<script>
import axios from "axios";

export default {
  name: "AdminReporteDia",

  data() {
    return {
      vista: "reporte",

      
      loading: false,
      error: "",
      reporte: {
        fecha: "",
        total_pedidos: 0,
        pedidos_cobrados: 0,
        ventas_cobradas: 0,
        estados: { pendiente: 0, en_proceso: 0, entregado: 0, cancelado: 0 },
        por_metodo: {
          efectivo: { cantidad: 0, total: 0 },
          debito: { cantidad: 0, total: 0 },
          credito: { cantidad: 0, total: 0 },
          transferencia: { cantidad: 0, total: 0 }
        }
      },

      // PRODUCTOS
      categorias: [],
      productos: [],
      loadingProductos: false,
      errorProductos: "",
      loadingCrear: false,
      nuevo: {
        nombre: "",
        precio: "",
        categoria_id: "",
        imagen_url: ""
      }
    };
  },

  async mounted() {
    await this.cargarReporte();
  },

  methods: {
    irAVentas() {
      this.$router.push("/inicio");
    },

    mostrarProductos() {
      this.vista = "productos";
      this.ensureProductos();
    },

    async ensureProductos() {
      if (!this.categorias.length) await this.cargarCategorias();
      if (!this.productos.length) await this.cargarProductos();
    },

    logout() {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      localStorage.removeItem("rol");
      this.$router.push("/login");
    },

    getTokenOrRedirect() {
      const token = localStorage.getItem("token");
      if (!token) {
        this.$router.push("/login");
        return null;
      }
      return token;
    },

    
    async cargarReporte() {
      this.loading = true;
      this.error = "";

      try {
        const token = this.getTokenOrRedirect();
        if (!token) return;

        const res = await axios.get(
          "http://localhost:3000/api/pedidos/reportes/dia",
          { headers: { Authorization: `Bearer ${token}` } }
        );

        this.reporte = res.data;
      } catch (e) {
        console.error("Error cargando reporte del día:", e);
        this.error = e.response?.data?.mensaje || "Error cargando reporte";
      } finally {
        this.loading = false;
      }
    },

    
    async cargarCategorias() {
      this.errorProductos = "";

      try {
        const token = this.getTokenOrRedirect();
        if (!token) return;

        const res = await axios.get("http://localhost:3000/api/categorias", {
          headers: { Authorization: `Bearer ${token}` }
        });

        console.log("RESP CATEGORIAS:", res.data);

        const lista = Array.isArray(res.data)
          ? res.data
          : Array.isArray(res.data?.categorias)
            ? res.data.categorias
            : [];

        this.categorias = lista;

        if (!this.categorias.length) {
          this.errorProductos = "No llegaron categorías (mirá la consola: RESP CATEGORIAS).";
        }
      } catch (e) {
        console.error("Error cargando categorías:", e);
        this.errorProductos =
          e.response?.data?.mensaje ||
          `Error cargando categorías (${e.response?.status || "sin status"})`;
      }
    },

    async cargarProductos() {
      this.loadingProductos = true;
      this.errorProductos = "";

      try {
        const token = this.getTokenOrRedirect();
        if (!token) return;

        const res = await axios.get(
          "http://localhost:3000/api/productos/admin/listado",
          { headers: { Authorization: `Bearer ${token}` } }
        );

        const data = Array.isArray(res.data) ? res.data : [];
        this.productos = data.map((p) => ({ ...p, _loading: false }));
      } catch (e) {
        console.error("Error cargando productos:", e);
        this.errorProductos = e.response?.data?.mensaje || "Error cargando productos";
      } finally {
        this.loadingProductos = false;
      }
    },

    async agregarProducto() {
      this.errorProductos = "";

      const nombre = String(this.nuevo.nombre || "").trim();
      const precio = Number(this.nuevo.precio);
      const categoria_id = Number(this.nuevo.categoria_id || 0);
      const imagen_url = String(this.nuevo.imagen_url || "").trim();

      if (!nombre || !Number.isFinite(precio) || precio <= 0 || !categoria_id) {
        this.errorProductos = "Completá nombre, precio y categoría correctamente.";
        return;
      }

      this.loadingCrear = true;

      try {
        const token = this.getTokenOrRedirect();
        if (!token) return;

        await axios.post(
          "http://localhost:3000/api/productos",
          { nombre, precio, categoria_id, imagen_url },
          { headers: { Authorization: `Bearer ${token}` } }
        );

        this.nuevo = { nombre: "", precio: "", categoria_id: "", imagen_url: "" };
        await this.cargarProductos();
      } catch (e) {
        console.error("Error creando producto:", e);
        this.errorProductos = e.response?.data?.mensaje || "Error creando producto";
      } finally {
        this.loadingCrear = false;
      }
    },

    async toggleActivo(p) {
      p._loading = true;
      this.errorProductos = "";

      try {
        const token = this.getTokenOrRedirect();
        if (!token) return;

        const id = p.id;
        const activo = Number(p.activo) === 1;

        const endpoint = activo
          ? `http://localhost:3000/api/productos/${id}/desactivar`
          : `http://localhost:3000/api/productos/${id}/activar`;

        await axios.patch(endpoint, {}, {
          headers: { Authorization: `Bearer ${token}` }
        });

        await this.cargarProductos();
      } catch (e) {
        console.error("Error activando/desactivando:", e);
        this.errorProductos = e.response?.data?.mensaje || "Error actualizando estado";
      } finally {
        p._loading = false;
      }
    }
  }
};
</script>

<style scoped>

.admin {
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
  flex-wrap: wrap;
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

.actions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  justify-content: flex-end;
}

.grid {
  margin-top: 14px;
  display: grid;
  grid-template-columns: 1fr;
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
  gap: 12px;
}

.cardTitle {
  margin: 0;
  font-size: 0.95rem;
  color: #111827;
  font-weight: 800;
}

.info {
  color: #374151;
  font-weight: 700;
}

.error {
  color: #b91c1c;
  font-weight: 800;
}

.report .line {
  display: flex;
  justify-content: space-between;
  gap: 10px;
}

.label {
  color: #6b7280;
  font-weight: 700;
}

.value {
  color: #111827;
  font-weight: 800;
}

.kpis {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  margin-top: 8px;
}

.kpi {
  border: 1px solid #e5e7eb;
  background: #f9fafb;
  border-radius: 14px;
  padding: 10px 12px;
}

.kpi.small {
  padding: 8px 10px;
}

.kpiLabel {
  display: block;
  color: #6b7280;
  font-size: 0.85rem;
  font-weight: 700;
}

.kpiValue {
  display: block;
  margin-top: 4px;
  color: #b91c1c;
  font-weight: 900;
  font-size: 1.1rem;
}

.sectionTitle {
  margin-top: 10px;
  font-weight: 900;
  color: #111827;
}

.tabla {
  border: 1px solid #e5e7eb;
  border-radius: 14px;
  overflow: hidden;
}

.fila {
  display: grid;
  grid-template-columns: 1fr 80px 120px;
  gap: 10px;
  padding: 10px 12px;
  background: #fff;
  border-top: 1px solid #e5e7eb;
}

.fila.head {
  background: #f3f4f6;
  font-weight: 900;
  border-top: none;
}

.metodo {
  font-weight: 900;
  color: #111827;
}

.btn {
  border: none;
  border-radius: 999px;
  padding: 10px 14px;
  cursor: pointer;
  font-weight: 800;
  font-size: 0.9rem;
  transition: transform 0.08s ease, background 0.15s ease;
}

.btn:active {
  transform: translateY(1px);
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

@media (max-width: 700px) {
  .kpis {
    grid-template-columns: 1fr;
  }

  .fila {
    grid-template-columns: 1fr 70px 100px;
  }
}


.prodForm {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  padding-top: 6px;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.fLabel {
  font-weight: 800;
  color: #374151;
  font-size: 0.85rem;
}

.fInput {
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 10px 12px;
  outline: none;
}

.fInput:focus {
  border-color: #d1d5db;
}

.fullBtn {
  width: 100%;
  grid-column: 1 / -1;
}

.primary {
  background: #b91c1c;
  color: white;
}

.primary:hover {
  background: #991b1b;
}


.prodTableWrap {
  margin-top: 10px;
  border: 1px solid #e5e7eb;
  border-radius: 14px;
padding-bottom: 24px;
  max-height: 65vh;
  overflow-y: auto;
  overflow-x: auto;
}


.prodHead {
  position: sticky;
  top: 0;
  z-index: 2;
  background: #f3f4f6;
  font-weight: 900;
}

.prodHead,
.prodRow {
  display: grid;
  grid-template-columns: 1.4fr 120px 1fr 120px 140px;
  gap: 10px;
  padding: 10px 12px;
  align-items: center;
}

.prodRow {
  background: #fff;
  border-top: 1px solid #e5e7eb;
}

.right {
  text-align: right;
}

.bold {
  font-weight: 900;
  color: #111827;
}

.pillState {
  display: inline-block;
  padding: 4px 10px;
  border-radius: 999px;
  font-weight: 900;
  font-size: 0.85rem;
}

.pillState.on {
  background: #dcfce7;
  color: #166534;
}

.pillState.off {
  background: #fee2e2;
  color: #991b1b;
}

@media (max-width: 900px) {
  .prodForm {
    grid-template-columns: 1fr;
  }

  .prodHead,
  .prodRow {
    grid-template-columns: 1fr 100px 1fr 120px;
  }

  .prodHead span:last-child,
  .prodRow span:last-child {
    grid-column: 1 / -1;
    text-align: left;
  }
}
</style>
