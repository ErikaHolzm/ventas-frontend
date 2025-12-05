<template>
  <section class="product-grid" aria-label="Lista de productos">
    <h2 class="category-title">{{ currentCategory }}</h2>

    <div class="products">
      <article 
        v-for="product in filteredProducts" 
        :key="product.id" 
        class="product-card"
      >
        <img 
          :src="product.image" 
          :alt="`Imagen de ${product.name}`" 
          class="product-image"
        />

        <div class="product-body">
          <h3 class="product-name">{{ product.name }}</h3>

          <div class="product-footer">
            <span class="product-price">${{ product.price }}</span>

            <button
              class="product-add"
              @click="handleAdd(product)"
            >
              +
            </button>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>

<script>
// 👉 Cuando quieras usar backend, SOLO descomentá esto:
// import axios from "axios";

export default {
  name: "ProductGrid",
  props: {
    currentCategory: String
  },
  emits: ["add-to-cart"],

  computed: {
    filteredProducts() {

      // ---------------------------------------------------------
      // 🔹 AHORA: productos locales (demo)
      // 🔹 DESPUÉS: estos podrían venir de tu backend con Axios
      // ---------------------------------------------------------

      // Ejemplo de cómo sería con Axios:
      // --------------------------------
      // try {
      //   const response = await axios.get("http://TU_BACKEND_URL/api/products");
      //   return response.data;
      // } catch (error) {
      //   console.error("Error al traer productos", error);
      // }
      // --------------------------------
      // 👉 Por ahora usamos productos locales

      const allProducts = [
        { id: 1, category: "Hamburguesas", name: "Big Burger", price: 190, image: "BIGBURGER.jpg" },
        { id: 2, category: "Hamburguesas", name: "Cheese Burger", price: 150, image: "CHEESE.jpg" },
        { id: 3, category: "Bebidas",     name: "Coca Cola",     price: 90,  image: "COCA.webp" },
        { id: 4, category: "Bebidas",     name: "Sprite",     price: 90,  image: "SPRITE.png" },
        { id: 5, category: "Acompañamientos",     name: "Aros de cebolla",     price: 90,  image: "AROS.jpg" },
        { id: 6, category: "Acompañamientos",     name: "Papas con cheddar",     price: 90,  image: "CHEDDAR.avif" },
        { id: 7, category: "Postres",     name: "Sundae",     price: 90,  image: "SUNDAE.jpg" },
        { id: 8, category: "Pollo",       name: "Chicken Box",   price: 220, image: "chickenbox.webp" },
      ];

      return allProducts.filter(
        p => p.category === this.currentCategory
      );
    }
  },

  methods: {
    handleAdd(product) {
      this.$emit("add-to-cart", product);
    }
  },

  // ------------------------------------------------------------------
  // EJEMPLO: si querés traer productos automáticamente al cargar:
  // ------------------------------------------------------------------
  // async mounted() {
  //   try {
  //     const res = await axios.get("http://TU_BACKEND_URL/api/products");
  //     console.log("Productos desde backend:", res.data);
  //     // Luego los podrías guardar en data() en vez del array fijo
  //   } catch (err) {
  //     console.error("Backend no disponible:", err);
  //   }
  // }
  // ------------------------------------------------------------------
};
</script>

<style scoped>
.product-grid {
  padding: 20px;
}

.category-title {
  font-size: 1.2rem;
  font-weight: 600;
  margin-bottom: 16px;
  color: #111827;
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
  color: #b91c1c;
}

.product-add {
  width: 30px;
  height: 30px;
  border-radius: 999px;
  border: none;
  background: #b91c1c;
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

  .products {
    grid-template-columns: 1fr; 
  }
}
</style>
