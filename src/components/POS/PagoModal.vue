<template>
  <div class="pago-fondo" role="dialog" aria-modal="true" aria-labelledby="pago-titulo" @click.self="cerrar">
    <div class="pago-caja">
      <!-- Paso 1: elegir método y confirmar -->
      <template v-if="!resultado">
        <h2 id="pago-titulo">Cobrar orden</h2>
        <p class="pago-total">{{ formatear(total) }}</p>

        <p class="pago-subtitulo">Método de pago</p>
        <div class="pago-metodos">
          <button
            v-for="m in metodos"
            :key="m.valor"
            type="button"
            class="pago-metodo"
            :class="{ activo: metodo === m.valor }"
            :aria-pressed="metodo === m.valor"
            @click="metodo = m.valor"
          >
            <span aria-hidden="true">{{ m.icono }}</span>
            {{ m.texto }}
          </button>
        </div>

        <p v-if="error" class="pago-error">{{ error }}</p>

        <div class="pago-acciones">
          <button type="button" class="pago-btn secundario" :disabled="procesando" @click="cerrar">Cancelar</button>
          <button type="button" class="pago-btn primario" :disabled="procesando" @click="$emit('confirmar', metodo)">
            {{ procesando ? "Cobrando..." : `Confirmar cobro` }}
          </button>
        </div>
      </template>

      <!-- Paso 2: cobrado -->
      <template v-else>
        <div class="pago-ok" aria-hidden="true">✓</div>
        <h2 id="pago-titulo">Pedido #{{ resultado.pedidoId }} cobrado</h2>
        <p class="pago-detalle">
          {{ formatear(resultado.total) }} · {{ nombreMetodo(resultado.metodo) }}
        </p>
        <p class="pago-nota">El pedido ya aparece en la pantalla de cocina.</p>
        <button type="button" class="pago-btn primario ancho" @click="cerrar">Nueva venta</button>
      </template>
    </div>
  </div>
</template>

<script>
// Reemplaza los prompt/confirm/alert del navegador que se usaban antes para cobrar:
// había que escribir el método de pago a mano y cualquier error de tipeo cancelaba el cobro.
const METODOS = [
  { valor: "efectivo", texto: "Efectivo", icono: "💵" },
  { valor: "debito", texto: "Débito", icono: "💳" },
  { valor: "credito", texto: "Crédito", icono: "💳" },
  { valor: "transferencia", texto: "Transferencia", icono: "🏦" }
];

export default {
  name: "PagoModal",
  props: {
    total: { type: Number, required: true },
    procesando: { type: Boolean, default: false },
    error: { type: String, default: "" },
    resultado: { type: Object, default: null }
  },
  emits: ["confirmar", "cerrar"],
  data() {
    return { metodos: METODOS, metodo: "efectivo" };
  },
  mounted() {
    window.addEventListener("keydown", this.onKey);
  },
  unmounted() {
    window.removeEventListener("keydown", this.onKey);
  },
  methods: {
    formatear(monto) {
      return "$" + Number(monto).toLocaleString("es-UY");
    },
    nombreMetodo(valor) {
      return METODOS.find((m) => m.valor === valor)?.texto || valor;
    },
    cerrar() {
      if (!this.procesando) this.$emit("cerrar");
    },
    onKey(e) {
      if (e.key === "Escape") this.cerrar();
    }
  }
};
</script>

<style scoped>
.pago-fondo {
  position: fixed;
  inset: 0;
  z-index: 50;
  background: rgba(17, 24, 39, 0.55);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
}

.pago-caja {
  width: 100%;
  max-width: 420px;
  background: #ffffff;
  border-radius: 20px;
  padding: 28px 24px 24px;
  text-align: center;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.25);
}

.pago-caja h2 {
  font-size: 1.15rem;
  font-weight: 700;
}

.pago-total {
  font-size: 2.6rem;
  font-weight: 800;
  margin: 6px 0 20px;
}

.pago-subtitulo {
  text-align: left;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--texto-suave);
  margin-bottom: 8px;
}

.pago-metodos {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.pago-metodo {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 14px 10px;
  border-radius: 12px;
  border: 2px solid var(--borde);
  background: #ffffff;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  transition: border-color 0.15s ease, background 0.15s ease;
}

.pago-metodo:hover {
  border-color: #d1d5db;
}

.pago-metodo.activo {
  border-color: var(--texto);
  background: #f9fafb;
}

.pago-error {
  margin-top: 14px;
  padding: 10px 12px;
  border-radius: 10px;
  background: #fef2f2;
  color: var(--rojo-oscuro);
  font-size: 0.9rem;
  font-weight: 500;
}

.pago-acciones {
  display: grid;
  grid-template-columns: 1fr 1.4fr;
  gap: 10px;
  margin-top: 22px;
}

.pago-btn {
  padding: 13px;
  border-radius: 12px;
  font-size: 0.95rem;
  font-weight: 700;
  cursor: pointer;
  border: none;
}

.pago-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.pago-btn.primario {
  background: var(--rojo);
  color: #ffffff;
}

.pago-btn.primario:hover:not(:disabled) {
  background: var(--rojo-oscuro);
}

.pago-btn.secundario {
  background: #ffffff;
  border: 1px solid var(--borde);
  color: var(--texto);
}

.pago-btn.ancho {
  width: 100%;
  margin-top: 20px;
}

.pago-ok {
  width: 56px;
  height: 56px;
  margin: 0 auto 14px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: #dcfce7;
  color: #15803d;
  font-size: 1.6rem;
  font-weight: 800;
}

.pago-detalle {
  margin-top: 6px;
  font-size: 1.05rem;
  font-weight: 600;
}

.pago-nota {
  margin-top: 6px;
  color: var(--texto-suave);
  font-size: 0.9rem;
}
</style>
