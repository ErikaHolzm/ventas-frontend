<template>
  <div class="cart-panel" id="orden">
    <div class="cart-head">
      <h2 class="cart-title">Orden actual</h2>
      <span v-if="cart.length" class="cart-count">{{ unidades }} {{ unidades === 1 ? "producto" : "productos" }}</span>
    </div>

    <div v-if="!cart.length" class="cart-empty">
      <span class="cart-empty-icon" aria-hidden="true">🛒</span>
      <p>Tocá un producto para agregarlo a la orden.</p>
    </div>

    <ul v-else class="cart-list">
      <li v-for="item in cart" :key="item.id" class="cart-item">
        <div class="cart-item-info">
          <strong class="cart-item-name">{{ item.name }}</strong>
          <span class="cart-item-unit">{{ formatear(item.price) }} c/u</span>
        </div>

        <!-- Antes solo se podía agregar de a uno tocando el producto, y la única forma de bajar la cantidad era borrar el ítem -->
        <div class="cart-qty">
          <button type="button" :aria-label="`Quitar uno de ${item.name}`" @click="$emit('change-qty', item.id, -1)">−</button>
          <span>{{ item.quantity }}</span>
          <button type="button" :aria-label="`Agregar uno de ${item.name}`" @click="$emit('change-qty', item.id, 1)">+</button>
        </div>

        <span class="cart-item-price">{{ formatear(item.price * item.quantity) }}</span>
      </li>
    </ul>

    <div v-if="cart.length" class="cart-footer">
      <div class="cart-total-row">
        <span>Total</span>
        <span class="cart-total-amount">{{ formatear(total) }}</span>
      </div>

      <button type="button" class="btn btn-primary" @click="$emit('process-payment')">
        Cobrar {{ formatear(total) }}
      </button>

      <button type="button" class="btn btn-secondary" @click="$emit('clear-cart')">
        Vaciar orden
      </button>
    </div>
  </div>
</template>

<script>
export default {
  name: "CartPanel",
  props: {
    cart: {
      type: Array,
      required: true
    }
  },
  emits: ["change-qty", "clear-cart", "process-payment"],
  computed: {
    total() {
      return this.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    },
    unidades() {
      return this.cart.reduce((sum, item) => sum + item.quantity, 0);
    }
  },
  methods: {
    formatear(monto) {
      return "$" + Number(monto).toLocaleString("es-UY");
    }
  }
};
</script>

<style scoped>
.cart-panel {
  background: #ffffff;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  height: 100%;
}

.cart-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
}

.cart-title {
  font-size: 1.15rem;
  font-weight: 800;
  color: var(--texto);
}

.cart-count {
  font-size: 0.85rem;
  color: var(--texto-suave);
}

.cart-empty {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 32px 12px;
  text-align: center;
  color: var(--texto-suave);
  font-size: 0.92rem;
  border: 1px dashed var(--borde);
  border-radius: 14px;
}

.cart-empty-icon {
  font-size: 1.8rem;
}

.cart-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
}

.cart-item {
  display: grid;
  grid-template-columns: 1fr auto 72px;
  align-items: center;
  gap: 10px;
  padding: 12px 0;
  border-bottom: 1px solid #f1f1f1;
}

.cart-item-info {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.cart-item-name {
  font-size: 0.92rem;
  font-weight: 600;
}

.cart-item-unit {
  font-size: 0.8rem;
  color: var(--texto-suave);
}

.cart-qty {
  display: flex;
  align-items: center;
  gap: 2px;
  background: #f3f4f6;
  border-radius: 999px;
  padding: 2px;
}

.cart-qty button {
  width: 28px;
  height: 28px;
  border: none;
  border-radius: 50%;
  background: #ffffff;
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);
}

.cart-qty button:hover {
  color: var(--rojo);
}

.cart-qty span {
  min-width: 24px;
  text-align: center;
  font-weight: 700;
  font-size: 0.9rem;
}

.cart-item-price {
  text-align: right;
  font-weight: 700;
  font-size: 0.92rem;
}

.cart-footer {
  margin-top: auto;
  padding-top: 14px;
  border-top: 1px solid var(--borde);
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.cart-total-row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  font-weight: 600;
}

.cart-total-amount {
  font-size: 1.6rem;
  font-weight: 800;
}

.btn {
  width: 100%;
  padding: 13px 14px;
  border-radius: 12px;
  font-size: 0.95rem;
  font-weight: 700;
  cursor: pointer;
  border: none;
  transition: background 0.15s ease, color 0.15s ease;
}

.btn-primary {
  background: var(--rojo);
  color: #ffffff;
}

.btn-primary:hover {
  background: var(--rojo-oscuro);
}

.btn-secondary {
  background: #ffffff;
  color: var(--texto-suave);
  border: 1px solid var(--borde);
}

.btn-secondary:hover {
  color: var(--texto);
  background: #f9fafb;
}
</style>
