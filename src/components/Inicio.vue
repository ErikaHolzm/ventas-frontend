<template>
  <main class="inicio">
    
    <!-- Categorías arriba -->
    <CategoryList @category-selected="setCategory" />
    
    <!-- Header -->
    <header class="titulo">
      <h1>Sistema de Ventas</h1>
      <p>Bienvenida al panel de ventas del restaurante</p>
    </header>

    <!-- Layout de POS: productos izquierda / carrito derecha -->
    <div class="main-content">

      <!-- Productos -->
      <section class="product-area">
        <ProductGrid
          :currentCategory="selectedCategory"
          @add-to-cart="onAddToCart"
        />
      </section>

      <!-- Carrito -->
      <aside class="cart-area">
        <CartPanel
          :cart="cart"
          @remove-item="onRemoveItem"
          @clear-cart="onClearCart"
          @process-payment="onProcessPayment"
        />
      </aside>

    </div>
    
  </main>
</template>

<script>
//  Cuando quieras conectar con tu backend usando Axios, descomentá esto:
// import axios from "axios";

import CategoryList from "./POS/CategoryList.vue";
import ProductGrid from "./POS/ProductGrid.vue";
import CartPanel from "./POS/CartPanel.vue";

export default {
  name: "Inicio",
  components: {
    CategoryList,
    ProductGrid,
    CartPanel
  },

  data() {
    return {
      selectedCategory: "Hamburguesas",
      cart: []
    };
  },

  methods: {
    setCategory(cat) {
      this.selectedCategory = cat;
    },

    onAddToCart(product) {
      console.log("Me avisó ProductGrid que agregue:", product);

      const existing = this.cart.find(item => item.id === product.id);

      if (existing) {
        existing.quantity += 1;
      } else {
        this.cart.push({
          id: product.id,
          name: product.name,
          price: product.price,
          quantity: 1
        });
      }
    },

    onRemoveItem(productId) {
      this.cart = this.cart.filter(item => item.id !== productId);
    },

    onClearCart() {
      this.cart = [];
    },

    // Aquí preparamos el lugar para llamar a tu backend
    async onProcessPayment() {
      if (!this.cart.length) return;

      const total = this.cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );

      const order = {
        items: this.cart,
        total,
        date: new Date().toISOString()
        // Podés agregar más cosas después: mesa, mozo, método de pago, etc.
      };

      // 🔻 EJEMPLO de cómo sería la petición al backend con Axios:
      // try {
      //   const response = await axios.post(
      //     "http://TU_BACKEND_URL/api/orders", // ⬅️ ACA IRÍA LA URL DE TU BACKEND
      //     order
      //   );
      //   console.log("Respuesta del backend:", response.data);
      // } catch (error) {
      //   console.error("Error al enviar la orden al backend:", error);
      // }

      // 🔹 Por ahora sigue siendo solo simulación en el front:
      alert("Pago procesado correctamente. Gracias por su compra! (Simulación sin backend)");
      this.cart = [];
    }
  }
};
</script>

<style scoped>
.inicio {
  height: 100vh;
  width: 100vw;
  display: flex;
  flex-direction: column;
  background: #f0f0f0;
  overflow: hidden;
}

.titulo {
  padding: 10px 20px;
  background: #fff;
  border-bottom: 1px solid #ddd;
}

.main-content {
  flex: 1;
  display: flex;
  flex-direction: row; 
  width: 100%;
  height: 100%;
}

.product-area {
  flex: 3;
  padding: 20px;
  overflow-y: auto;
  box-sizing: border-box;
}

.cart-area {
  flex: 1;
  padding: 20px;
  background: #ffffff;
  border-left: 2px solid #ddd;
  box-sizing: border-box;
  overflow-y: auto;
}


@media (max-width: 900px) {
  .inicio {
    height: auto;            
    min-height: 100vh;
    overflow: auto;          
  }

  .main-content {
    flex-direction: column;  
    height: auto;
  }

  .product-area,
  .cart-area {
    flex: none;
    width: 100%;
    padding: 16px;
  }

  .cart-area {
    border-left: none;
    border-top: 1px solid #ddd;  
  }
}


@media (max-width: 600px) {
  .titulo {
    padding: 8px 12px;
  }

  .product-area,
  .cart-area {
    padding: 12px;
  }
}
@media (max-width: 1024px) {
  .inicio {
    height: auto;     
    overflow: visible;  
  }
}

</style>
