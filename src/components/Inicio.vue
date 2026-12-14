<template>
  <main class="inicio">
    <header class="titulo">
      <div class="marca">
        <span class="marca-logo" aria-hidden="true">$</span>
        <div>
          <h1>Punto de venta</h1>
          <p>{{ nombreUsuario }} · {{ nombreRol }}</p>
        </div>
      </div>

      <div class="right">
        <button v-if="userRole === 'admin'" class="perfil-btn" @click="$router.push('/admin')">Panel admin</button>
        <button v-else-if="userRole === 'cajero'" class="perfil-btn" @click="$router.push('/cajero')">Mi turno</button>
        <button class="logout-btn" @click="logout">Salir</button>
      </div>
    </header>

    <!-- Antes las categorías estaban arriba del título -->
    <CategoryList @category-selected="setCategory" />

    <div class="main-content">
      <section class="product-area">
        <ProductGrid :currentCategory="selectedCategory" @add-to-cart="onAddToCart" />
      </section>

      <aside class="cart-area">
        <CartPanel
          :cart="cart"
          @change-qty="onChangeQty"
          @clear-cart="onClearCart"
          @process-payment="abrirPago"
        />
      </aside>
    </div>

    <!-- En el celular el carrito queda abajo de todo: esta barra muestra el total y lleva hasta él -->
    <a v-if="cart.length" href="#orden" class="barra-orden">
      <span>{{ unidades }} {{ unidades === 1 ? "producto" : "productos" }}</span>
      <strong>Ver orden · ${{ total.toLocaleString("es-UY") }}</strong>
    </a>

    <PagoModal
      v-if="pago.abierto"
      :total="total"
      :procesando="pago.procesando"
      :error="pago.error"
      :resultado="pago.resultado"
      @confirmar="cobrar"
      @cerrar="cerrarPago"
    />
  </main>
</template>

<script>
import axios from "axios";

import CategoryList from "./POS/CategoryList.vue";
import ProductGrid from "./POS/ProductGrid.vue";
import CartPanel from "./POS/CartPanel.vue";
import PagoModal from "./POS/PagoModal.vue";

const ROLES = { admin: "Administrador", cajero: "Cajero", cocina: "Cocina", empleado: "Empleado" };

export default {
  name: "Inicio",
  components: { CategoryList, ProductGrid, CartPanel, PagoModal },

  data() {
    return {
      selectedCategory: "Hamburguesas",
      cart: [],
      pago: { abierto: false, procesando: false, error: "", resultado: null }
    };
  },

  computed: {
    userRole() {
      return localStorage.getItem("rol") || "invitado";
    },
    nombreRol() {
      return ROLES[this.userRole] || "Invitado";
    },
    nombreUsuario() {
      try {
        return JSON.parse(localStorage.getItem("user"))?.nombre || "";
      } catch {
        return "";
      }
    },
    total() {
      return this.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    },
    unidades() {
      return this.cart.reduce((sum, item) => sum + item.quantity, 0);
    }
  },

  methods: {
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
      else this.cart.push({ id: product.id, name: product.name, price: Number(product.price), quantity: 1 });
    },

    // Suma o resta una unidad; si llega a 0, el producto sale de la orden
    onChangeQty(productId, cambio) {
      const item = this.cart.find((i) => i.id === productId);
      if (!item) return;
      item.quantity += cambio;
      if (item.quantity <= 0) this.cart = this.cart.filter((i) => i.id !== productId);
    },

    onClearCart() {
      this.cart = [];
    },

    abrirPago() {
      if (!this.cart.length) return;
      this.pago = { abierto: true, procesando: false, error: "", resultado: null };
    },

    cerrarPago() {
      // Si ya se cobró, se limpia la orden para la próxima venta
      if (this.pago.resultado) this.cart = [];
      this.pago = { abierto: false, procesando: false, error: "", resultado: null };
    },

    // Crea el pedido y lo cobra con el método elegido en el cartel
    async cobrar(metodo_pago) {
      const token = localStorage.getItem("token");
      if (!token) {
        this.$router.push("/login");
        return;
      }

      this.pago.procesando = true;
      this.pago.error = "";
      const headers = { Authorization: `Bearer ${token}` };

      try {
        const items = this.cart.map((item) => ({ producto_id: item.id, cantidad: item.quantity }));

        // 1) Crear pedido
        const creado = await axios.post("/api/pedidos", { items }, { headers });
        const pedidoId = creado.data?.pedidoId;
        if (!pedidoId) throw new Error("No se pudo crear el pedido");

        // 2) Cobrar pedido
        await axios.put(`/api/pedidos/${pedidoId}/cobrar`, { metodo_pago }, { headers });

        this.pago.resultado = { pedidoId, total: Number(creado.data?.total || this.total), metodo: metodo_pago };
      } catch (error) {
        this.pago.error = error.response?.data?.mensaje || error.message || "No se pudo cobrar el pedido";
      } finally {
        this.pago.procesando = false;
      }
    }
  }
};
</script>

<style scoped>
.titulo {
  padding: 14px 24px;
  background: #fff;
  border-bottom: 1px solid var(--borde);
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}

.marca {
  display: flex;
  align-items: center;
  gap: 12px;
}

.marca-logo {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  background: var(--rojo);
  color: #fff;
  font-weight: 800;
  font-size: 1.2rem;
}

.marca h1 {
  font-size: 1.15rem;
  font-weight: 800;
  line-height: 1.2;
}

.marca p {
  font-size: 0.85rem;
  color: var(--texto-suave);
}

.right {
  display: flex;
  align-items: center;
  gap: 8px;
}

.perfil-btn,
.logout-btn {
  padding: 9px 16px;
  border-radius: 10px;
  cursor: pointer;
  font-weight: 600;
  font-size: 0.9rem;
}

.perfil-btn {
  background: #fff;
  border: 1px solid var(--borde);
  color: var(--texto);
}

.perfil-btn:hover {
  background: #f9fafb;
}

.logout-btn {
  background: var(--texto);
  border: 1px solid var(--texto);
  color: #fff;
}

.logout-btn:hover {
  background: #000;
}

/* En compu: pantalla fija, con scroll solo en los productos y en la orden */
.inicio {
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--fondo);
  overflow: hidden;
}

.main-content {
  flex: 1;
  min-height: 0;
  display: flex;
}

.product-area {
  flex: 1;
  overflow-y: auto;
}

.cart-area {
  width: 380px;
  flex-shrink: 0;
  background: #ffffff;
  border-left: 1px solid var(--borde);
  overflow-y: auto;
}

.barra-orden {
  display: none;
}

/* Tablet y celular: la página se desplaza normalmente y la orden queda abajo */
@media (max-width: 900px) {
  .inicio {
    height: auto;
    min-height: 100vh;
    overflow: visible;
    padding-bottom: 80px;
  }

  .main-content {
    flex-direction: column;
  }

  .cart-area {
    width: 100%;
    border-left: none;
    border-top: 1px solid var(--borde);
    scroll-margin-top: 12px;
  }

  .barra-orden {
    position: fixed;
    left: 12px;
    right: 12px;
    bottom: 12px;
    z-index: 20;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 14px 18px;
    border-radius: 14px;
    background: var(--texto);
    color: #fff;
    text-decoration: none;
    font-size: 0.92rem;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.25);
  }
}

@media (max-width: 600px) {
  .titulo {
    padding: 10px 12px;
  }

  .marca-logo {
    width: 34px;
    height: 34px;
  }
}
</style>
