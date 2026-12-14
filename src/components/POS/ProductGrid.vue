<template>
  <section class="product-grid" aria-label="Lista de productos">
    <h2 class="category-title">{{ currentCategory }}</h2>

    <p v-if="loading" class="info">Cargando productos...</p>
    <p v-if="errorMessage" class="error">{{ errorMessage }}</p>

    <p v-if="!loading && !errorMessage && products.length === 0" class="info">
      No hay productos en esta categoría.
    </p>

    <div v-if="!loading && !errorMessage && products.length" class="products">
      <!-- Toda la tarjeta agrega el producto (antes tenía cursor de clic pero solo funcionaba el "+") -->
      <article v-for="product in products" :key="product.id" class="product-card" @click="handleAdd(product)">
        <img
          :src="getImage(product)"
          :alt="`Imagen de ${product.name}`"
          class="product-image"
          @error="onImgError"
        />

        <div class="product-body">
          <h3 class="product-name">{{ product.name }}</h3>

          <div class="product-footer">
            <span class="product-price">${{ Number(product.price).toLocaleString("es-UY") }}</span>

            <button class="product-add" :aria-label="`Agregar ${product.name}`" @click.stop="handleAdd(product)">
              +
            </button>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>

<script>
import axios from "axios";

export default {
  name: "ProductGrid",
  props: {
    currentCategory: { type: String, default: "" }
  },
  emits: ["add-to-cart"],

  data() {
    return {
      products: [],
      categorias: [],
      loading: false,
      errorMessage: ""
    };
  },

  async mounted() {
    // 1) traer categorías (una vez)
    await this.cargarCategorias();

    // 2) traer productos de la categoría actual
    await this.cargarProductosPorCategoria();
  },

  watch: {
    currentCategory() {
      this.cargarProductosPorCategoria();
    }
  },

  methods: {
    // ✅ normalizador para comparar nombres sin problemas (mayúsculas/espacios)
    normalizar(txt) {
      return (txt || "")
        .toString()
        .trim()
        .toLowerCase();
    },

    async cargarCategorias() {
      this.errorMessage = "";

      try {
        const token = localStorage.getItem("token");

        if (!token) {
          this.errorMessage = "No hay token. Iniciá sesión de nuevo.";
          return;
        }

        const res = await axios.get("/api/categorias", {
          headers: { Authorization: `Bearer ${token}` }
        });

        this.categorias = Array.isArray(res.data) ? res.data : [];

       
        console.log("CATEGORIAS (backend):", this.categorias);
      } catch (error) {
        console.log("ERROR CATEGORIAS:", error);
        console.log("RESPUESTA CATEGORIAS:", error.response);

        this.errorMessage =
          error.response?.data?.mensaje ||
          `Error cargando categorías (${error.response?.status || "sin status"})`;
      }
    },

        obtenerCategoriaIdPorNombre(nombreCategoria) {
      const normalizar = (txt) =>
        String(txt || "").trim().toLowerCase();

      const buscada = normalizar(nombreCategoria);

      const cat = this.categorias.find(c => normalizar(c.nombre) === buscada);
      return cat ? cat.id : null;
    },


    async cargarProductosPorCategoria() {
      this.loading = true;
      this.errorMessage = "";
      this.products = [];

      try {
        const token = localStorage.getItem("token");

        if (!token) {
          this.errorMessage = "No hay token. Iniciá sesión de nuevo.";
          return;
        }

        // si todavía no cargaron categorías, reintentar una vez
        if (!this.categorias.length) {
          await this.cargarCategorias();
        }

        const categoriaId = this.obtenerCategoriaIdPorNombre(this.currentCategory);

        if (!categoriaId) {
          
          this.errorMessage = `La categoría "${this.currentCategory}" no existe en la base de datos.`;
          return;
        }

        
        const res = await axios.get(
          `/api/productos/categoria/${categoriaId}`
,
          { headers: { Authorization: `Bearer ${token}` } }
        );

        const data = Array.isArray(res.data) ? res.data : [];

        
        console.log("PRODUCTOS (backend):", data);

        // backend devuelve: [{ id, nombre, precio }]
        this.products = data.map((p) => ({
          id: p.id,
          category: this.currentCategory,
          name: p.nombre,
          price: Number(p.precio),
          image:  p.imagen_url || ""
        }));
      } catch (error) {
        console.log("ERROR PRODUCTOS:", error);
        console.log("RESPUESTA PRODUCTOS:", error.response);

        this.errorMessage =
          error.response?.data?.mensaje ||
          `Error cargando productos (${error.response?.status || "sin status"})`;
      } finally {
        this.loading = false;
      }
    },

    handleAdd(product) {
      this.$emit("add-to-cart", product);
    },

    // ✅ imágenes opcionales: si no existe, muestra placeholder
    getImage(product) {
      return product.image || "https://via.placeholder.com/600x400?text=Producto";
    },

    onImgError(e) {
      e.target.src = "https://via.placeholder.com/600x400?text=Producto";
    }
  }
};
</script>

<style scoped>
.product-grid {
  padding: 20px;
}

.category-title {
  font-size: 1.4rem;
  font-weight: 800;
  margin-bottom: 16px;
  color: #111827;
}

.info {
  color: #374151;
  font-weight: 600;
  margin: 10px 0;
}

.error {
  color: #b91c1c;
  font-weight: 800;
  margin: 10px 0;
}

.products {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 16px;
}

/* Card */
.product-card {
  background: #ffffff;
  border-radius: 18px;
  box-shadow: 0 8px 20px rgba(15, 23, 42, 0.06);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  cursor: pointer;
  transition: transform 0.12s ease, box-shadow 0.12s ease;
}

.product-card:active {
  transform: scale(0.98);
}

.product-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 12px 26px rgba(15, 23, 42, 0.12);
}

/* Imagen arriba */
.product-image {
  width: 100%;
  height: 160px;
  object-fit: cover;
}

.product-body {
  padding: 10px 12px 12px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.product-name {
  font-size: 0.95rem;
  font-weight: 600;
  color: #111827;
  margin: 0;
}

.product-footer {
  margin-top: 4px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.product-price {
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--texto);
}

.product-add {
  width: 30px;
  height: 30px;
  border-radius: 999px;
  border: none;
  background: var(--rojo);
  color: #ffffff;
  font-size: 1.2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 6px 14px rgba(185, 28, 28, 0.35);
  transition: transform 0.1s ease, box-shadow 0.1s ease, background 0.15s ease;
}

.product-add:hover {
  background: #991b1b;
  transform: translateY(-1px);
  box-shadow: 0 8px 18px rgba(185, 28, 28, 0.4);
}

@media (max-width: 900px) {
  .products {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 600px) {
  .product-grid {
    padding: 12px;
  }

  /* Dos columnas en el celular: antes era una tarjeta gigante por fila */
  .products {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }

  .product-image {
    height: 110px;
  }

  .product-name {
    font-size: 0.88rem;
  }
}
</style>
