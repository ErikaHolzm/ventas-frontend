<template>
  <main class="inicio">
    <CategoryList @category-selected="setCategory" />

    <header class="titulo">
      <div class="left">
        <h1>Sistema de Ventas</h1>
        <p>Bienvenida al panel de ventas del restaurante</p>
      </div>

      <div class="right">
        <span class="user-role">
          {{ userRole === 'admin'
            ? 'Administrador'
            : userRole === 'cajero'
            ? 'Cajero'
            : userRole === 'empleado'
            ? 'Empleado'
            : 'Invitado'
          }}
        </span>

        <button class="perfil-btn" @click="goToProfile">Ver Perfil</button>

        <button v-if="userRole === 'admin'" class="perfil-btn" @click="goToAdmin">
          Panel Admin
        </button>

        <button class="logout-btn" @click="logout">Cerrar sesión</button>
      </div>
    </header>

    <div class="main-content">
      <section class="product-area">
        <div class="product-scroll">
          <ProductGrid
            :currentCategory="selectedCategory"
            @add-to-cart="onAddToCart"
          />
        </div>
      </section>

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
import axios from "axios";

import CategoryList from "./POS/CategoryList.vue";
import ProductGrid from "./POS/ProductGrid.vue";
import CartPanel from "./POS/CartPanel.vue";

export default {
  name: "Inicio",
  components: { CategoryList, ProductGrid, CartPanel },

  data() {
    return {
      selectedCategory: "Hamburguesas",
      cart: []
    };
  },

  computed: {
    userRole() {
      return localStorage.getItem("rol") || "invitado";
    }
  },

  methods: {
    goToProfile() {
      const rol = localStorage.getItem("rol");
      if (rol === "admin") this.$router.push("/admin");
      else if (rol === "cajero") this.$router.push("/cajero");
      else this.$router.push("/inicio");
    },

    goToAdmin() {
      this.$router.push("/admin");
    },

    logout() {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      localStorage.removeItem("rol");
      this.$router.push("/login");
    },

    setCategory(cat) {
      this.selectedCategory = cat;
    },

    onAddToCart(product) {
      const existing = this.cart.find((item) => item.id === product.id);

      if (existing) existing.quantity += 1;
      else {
        this.cart.push({
          id: product.id,
          name: product.name,
          price: Number(product.price),
          quantity: 1
        });
      }
    },

    onRemoveItem(productId) {
      this.cart = this.cart.filter((item) => item.id !== productId);
    },

    onClearCart() {
      this.cart = [];
    },

    // ✅ COBRAR PRIMERO (crear pedido -> cobrar)
    async onProcessPayment() {
      if (!this.cart.length) return;

      try {
        const token = localStorage.getItem("token");
        if (!token) {
          alert("No hay token. Iniciá sesión de nuevo.");
          this.$router.push("/login");
          return;
        }

        // ✅ Prompt método de pago
        const raw = window.prompt(
          "Método de pago: efectivo / debito / credito / transferencia",
          "efectivo"
        );

        // ✅ SI CANCELA (raw === null) -> NO SE CREA PEDIDO, NO SE COBRA
        if (raw === null) {
          alert("Pago cancelado.");
          return;
        }

        const normalizar = (txt) =>
          String(txt || "")
            .trim()
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "");

        const metodo = normalizar(raw);

        const mapa = {
          efectivo: "efectivo",
          cash: "efectivo",
          debito: "debito",
          tarjeta: "debito",
          credito: "credito",
          transferencia: "transferencia",
          transf: "transferencia"
        };

        // ✅ Si escribe algo inválido -> cancelamos (NO usar default "efectivo")
        const metodo_pago = mapa[metodo];
        if (!metodo_pago) {
          alert("Método inválido. Pago cancelado.");
          return;
        }

        // ✅ Confirmación final (opcional pero recomendable)
        const confirmar = window.confirm(`Confirmar cobro por ${metodo_pago}?`);
        if (!confirmar) {
          alert("Pago cancelado.");
          return;
        }

        const headers = { Authorization: `Bearer ${token}` };

        const items = this.cart.map((item) => ({
          producto_id: item.id,
          cantidad: item.quantity
        }));

        // 1) Crear pedido
        const creado = await axios.post(
          "http://localhost:3000/api/pedidos",
          { items },
          { headers }
        );

        const pedidoId = creado.data?.pedidoId;
        const total = Number(creado.data?.total || 0);

        if (!pedidoId) throw new Error("El backend no devolvió pedidoId");

        // 2) Cobrar pedido
        await axios.put(
          `http://localhost:3000/api/pedidos/${pedidoId}/cobrar`,
          { metodo_pago },
          { headers }
        );

        alert(
          `✅ Pedido #${pedidoId} COBRADO\nTotal: $${total.toFixed(2)}\nMétodo: ${metodo_pago}`
        );

        this.cart = [];
      } catch (error) {
        console.error("Error procesando pago:", error);
        alert(error.response?.data?.mensaje || error.message || "Error al procesar el pago");
      }
    }
  }
};
</script>

<style scoped>
.titulo {
  padding: 10px 20px;
  background: #fff;
  border-bottom: 1px solid #ddd;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.user-role {
  font-weight: bold;
  color: #b91c1c;
}

.perfil-btn,
.logout-btn {
  padding: 6px 12px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
}

.perfil-btn {
  background: #e5e7eb;
}

.logout-btn {
  background: #b91c1c;
  color: white;
}

.logout-btn:hover {
  background: #991b1b;
}

.inicio {
  height: 100vh;
  width: 100vw;
  display: flex;
  flex-direction: column;
  background: #f0f0f0;
  overflow: hidden;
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
  background: #ffffff;
  border-left: 2px solid #ddd;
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
