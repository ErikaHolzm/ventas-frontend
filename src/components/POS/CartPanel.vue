<template>
  <div class="cart-panel">
    <h2 class="cart-title">Orden Actual</h2>

    <p v-if="!cart.length" class="cart-empty">No hay productos en el carrito.</p>

    <ul v-else class="cart-list">
      <li v-for="item in cart" :key="item.id" class="cart-item">
        <div class="cart-item-info">
          <strong class="cart-item-name">{{ item.name }}</strong>
          <span class="cart-item-qty">x{{ item.quantity }}</span>
        </div>
        <div class="cart-item-right">
          <span class="cart-item-price">
            ${{ (item.price * item.quantity).toFixed(2) }}
          </span>
          <button class="cart-remove" @click="$emit('remove-item', item.id)">✕</button>
        </div>
      </li>
    </ul>

    <div v-if="cart.length" class="cart-footer">
      <div class="cart-total-row">
        <span>Total</span>
        <span class="cart-total-amount">${{ total.toFixed(2) }}</span>
      </div>

      <button
        class="btn btn-primary"
        @click="$emit('process-payment')"
      >
        Procesar Pago
      </button>

      <button
        class="btn btn-secondary"
        @click="$emit('clear-cart')"
      >
        Vaciar carrito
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
  computed: {
    total() {
      return this.cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );
    }
  }
};
</script>
<style scoped>
.cart-panel {
  background: #ffffff;
  border-radius: 16px;
  padding: 16px 18px;
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.08);
  display: flex;
  flex-direction: column;
  gap: 12px;
  height: 100%;
  box-sizing: border-box;
}

.cart-title {
  font-size: 0.95rem;
  font-weight: 600;
  color: #111827;
  margin: 0 0 4px;
}

.cart-empty {
  font-size: 0.9rem;
  color: #6b7280;
}

.cart-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-height: 260px;
  overflow-y: auto;
}

/* Ítems del carrito */
.cart-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 10px;
  border-radius: 12px;
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  box-sizing: border-box;
}

.cart-item-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.cart-item-name {
  font-size: 0.9rem;
  color: #111827;
}

.cart-item-qty {
  font-size: 0.8rem;
  color: #6b7280;
}

.cart-item-right {
  display: flex;
  align-items: center;
  gap: 8px;
}

.cart-item-price {
  font-size: 0.9rem;
  font-weight: 600;
  color: #b91c1c;
}

/* Botón X */
.cart-remove {
  border: none;
  background: transparent;
  color: #9ca3af;
  cursor: pointer;
  font-size: 0.85rem;
  padding: 4px;
  border-radius: 999px;
  transition: background 0.15s, color 0.15s;
}

.cart-remove:hover {
  background: #fee2e2;
  color: #b91c1c;
}

/* Footer del carrito */
.cart-footer {
  margin-top: auto;
  border-top: 1px solid #e5e7eb;
  padding-top: 10px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.cart-total-row {
  display: flex;
  justify-content: space-between;
  font-size: 0.9rem;
  color: #374151;
}

.cart-total-amount {
  font-weight: 700;
  color: #b91c1c;
}

/* Botones grandes */
.btn {
  width: 100%;
  padding: 10px 14px;
  border-radius: 999px;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  border: none;
  outline: none;
  transition: transform 0.08s ease, box-shadow 0.08s ease, background 0.15s ease, color 0.15s ease;
}

.btn-primary {
  background: #b91c1c; /* Rojo tipo POS */
  color: #ffffff;
  box-shadow: 0 6px 18px rgba(185, 28, 28, 0.35);
}

.btn-primary:hover {
  background: #991b1b;
  transform: translateY(-1px);
  box-shadow: 0 8px 22px rgba(185, 28, 28, 0.4);
}

.btn-secondary {
  background: #ffffff;
  color: #6b7280;
  border: 1px solid #e5e7eb;
}

.btn-secondary:hover {
  background: #f3f4f6;
  color: #374151;
}
</style>

