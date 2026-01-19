<template>
  <div class="admin-container">
    <div class="admin-card">
      <h1 class="admin-title">Productos</h1>
      <p class="admin-subtitle">Gestión de productos del menú</p>

      
      <form class="form" @submit.prevent="crearProducto">
        <div class="form-grid">
          <div class="form-group">
            <label>Nombre</label>
            <input
              v-model="nuevo.nombre"
              type="text"
              placeholder="Ej: Hamburguesa completa"
              required
            />
          </div>

          <div class="form-group">
            <label>Precio</label>
            <input
              v-model.number="nuevo.precio"
              type="number"
              min="1"
              step="0.01"
              placeholder="Ej: 250"
              required
            />
          </div>

          
          <div class="form-group">
            <label>Categoría</label>
            <select v-model.number="nuevo.categoria_id" required>
              <option disabled value="">Seleccioná una categoría</option>
              <option v-for="c in categorias" :key="c.id" :value="c.id">
                {{ c.nombre }}
              </option>
            </select>
          </div>

          
          <div class="form-group">
            <label>URL de imagen</label>
            <input
              v-model="nuevo.imagen_url"
              type="url"
              placeholder="Pegá un link (https://...)"
            />
            
            <img
              v-if="nuevo.imagen_url"
              :src="nuevo.imagen_url"
              alt="Vista previa"
              class="preview"
              @error="nuevo.imagen_url = ''"
            />
          </div>

          <button class="btn-create" type="submit" :disabled="creating">
            {{ creating ? "Guardando..." : "Agregar" }}
          </button>
        </div>
      </form>

      
      <p v-if="loading" class="info">Cargando...</p>
      <p v-if="errorMessage" class="error">{{ errorMessage }}</p>

      
      <div v-if="!loading && productos.length" class="list">
        <div class="row header">
          <span>Nombre</span>
          <span>Precio</span>
          <span>Categoría</span>
          <span>Estado</span>
          <span>Acciones</span>
        </div>

        <div class="row" v-for="p in productos" :key="p.id">
          <span>{{ p.nombre }}</span>
          <span class="muted">$ {{ p.precio }}</span>
          <span class="badge">{{ p.categoria }}</span>

          <span class="estado" :class="{ off: p.activo === 0 }">
            {{ p.activo === 0 ? "Inactivo" : "Activo" }}
          </span>

          <div class="acciones">
            <button
              v-if="p.activo === 1"
              class="btn-small"
              @click="desactivarProducto(p.id)"
            >
              Desactivar
            </button>

            <button v-else class="btn-small" @click="activarProducto(p.id)">
              Activar
            </button>
          </div>
        </div>
      </div>

      <p v-if="!loading && !productos.length && !errorMessage" class="info">
        No hay productos para mostrar.
      </p>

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
  name: "Productos",

  data() {
    return {
      productos: [],
      categorias: [],

      loading: false,
      errorMessage: "",

      nuevo: {
        nombre: "",
        precio: "",
        categoria_id: "",
        imagen_url: "" // ✅ NUEVO
      },
      creating: false
    };
  },

  async mounted() {
    await this.cargarCategorias();
    await this.cargarProductos();
  },

  methods: {
    async cargarCategorias() {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get("http://localhost:3000/api/categorias", {
          headers: { Authorization: `Bearer ${token}` }
        });

        this.categorias = res.data;
      } catch (error) {
        this.errorMessage =
          error.response?.data?.mensaje || "Error cargando categorías";
      }
    },

    async cargarProductos() {
      this.loading = true;
      this.errorMessage = "";

      try {
        const token = localStorage.getItem("token");

        const res = await axios.get(
          "http://localhost:3000/api/productos/admin/listado",
          { headers: { Authorization: `Bearer ${token}` } }
        );

        this.productos = res.data;
      } catch (error) {
        this.errorMessage =
          error.response?.data?.mensaje || "Error cargando productos";
      } finally {
        this.loading = false;
      }
    },

    async crearProducto() {
      this.errorMessage = "";
      this.creating = true;

      if (!this.nuevo.categoria_id) {
        this.errorMessage = "Seleccioná una categoría.";
        this.creating = false;
        return;
      }

      try {
        const token = localStorage.getItem("token");

        // ✅ mandamos imagen_url también
        await axios.post(
          "http://localhost:3000/api/productos",
          {
            nombre: this.nuevo.nombre,
            precio: this.nuevo.precio,
            categoria_id: this.nuevo.categoria_id,
            imagen_url: this.nuevo.imagen_url
          },
          {
            headers: { Authorization: `Bearer ${token}` }
          }
        );

        // limpiar
        this.nuevo = { nombre: "", precio: "", categoria_id: "", imagen_url: "" };

        // recargar lista
        await this.cargarProductos();
      } catch (error) {
        this.errorMessage =
          error.response?.data?.mensaje || "Error creando producto";
      } finally {
        this.creating = false;
      }
    },

    async desactivarProducto(id) {
      const ok = confirm("¿Seguro que querés desactivar este producto?");
      if (!ok) return;

      try {
        const token = localStorage.getItem("token");

        // ✅ TU ROUTER REAL: PATCH /api/productos/:id/desactivar
        await axios.patch(
          `http://localhost:3000/api/productos/${id}/desactivar`,
          {},
          { headers: { Authorization: `Bearer ${token}` } }
        );

        await this.cargarProductos();
      } catch (error) {
        this.errorMessage =
          error.response?.data?.mensaje || "Error desactivando producto";
      }
    },

    async activarProducto(id) {
      const ok = confirm("¿Seguro que querés activar este producto?");
      if (!ok) return;

      try {
        const token = localStorage.getItem("token");

        await axios.patch(
          `http://localhost:3000/api/productos/${id}/activar`,
          {},
          { headers: { Authorization: `Bearer ${token}` } }
        );

        await this.cargarProductos();
      } catch (error) {
        this.errorMessage =
          error.response?.data?.mensaje || "Error activando producto";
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

.info {
  color: #374151;
  font-weight: 600;
}

.error {
  color: #b91c1c;
  font-weight: 700;
  margin-bottom: 10px;
}

/* FORM */
.form {
  margin: 14px 0 10px;
  text-align: left;
}

.form-grid {
  display: grid;
 grid-template-columns: 1.6fr 0.7fr 0.9fr 1.2fr auto;

  gap: 10px;
  align-items: end;
}
.preview {
  width: 220px;
  height: 120px;
  object-fit: cover;
  border-radius: 12px;
  border: 1px solid #e5e7eb;
  margin-top: 8px;
  display: block;
}

.form-group label {
  display: block;
  font-size: 0.85rem;
  color: #374151;
  font-weight: 700;
  margin-bottom: 4px;
}

.form-group input,
.form-group select {
  width: 100%;
  padding: 10px 12px;
  border-radius: 12px;
  border: 1px solid #d1d5db;
  outline: none;
  background: #fff;
}

.form-group input:focus,
.form-group select:focus {
  border-color: #b91c1c;
}

.btn-create {
  padding: 12px 14px;
  border-radius: 999px;
  border: none;
  background: #b91c1c;
  color: #ffffff;
  font-weight: 800;
  cursor: pointer;
  white-space: nowrap;
  box-shadow: 0 6px 18px rgba(185, 28, 28, 0.25);
}

.btn-create:hover {
  background: #991b1b;
}

.btn-create:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* LISTA */
.list {
  text-align: left;
  border: 1px solid #e5e7eb;
  border-radius: 14px;
  overflow: hidden;
  margin-top: 10px;
}

.row {
  display: grid;
  grid-template-columns: 1.6fr 0.7fr 1fr 0.7fr auto;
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
  white-space: nowrap;
}

.estado {
  font-weight: 800;
  color: #111827;
}

.estado.off {
  color: #b91c1c;
}

.acciones {
  display: flex;
  justify-content: flex-end;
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

  .form-grid {
    grid-template-columns: 1fr;
  }

  .row {
    grid-template-columns: 1fr;
    gap: 6px;
  }

  .acciones {
    justify-content: flex-start;
  }
}
</style>


