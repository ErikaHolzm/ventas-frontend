<template>
  <nav 
    class="categories" 
    aria-label="Categorías del menú"
    role="tablist"
  >
    <button
      v-for="category in categories"
      :key="category"
      @click="selectCategory(category)"
      class="category-btn"
      role="tab"
      :aria-selected="category === selectedCategory"
      :aria-pressed="category === selectedCategory"
      :aria-label="`Seleccionar categoría ${category}`"
    >
      {{ category }}
    </button>
  </nav>
</template>

<script>
export default {
  name: "CategoryList",
  data() {
    return {
      categories: [
        "Hamburguesas",
        "Pollo",
        "Acompañamientos",
        "Bebidas",
        "Postres"
      ],
      selectedCategory: "Hamburguesas" // categoría activa por defecto
    };
  },
  methods: {
    selectCategory(category) {
      this.selectedCategory = category;
      this.$emit('category-selected', category);
      
    }
    
  }
};
</script>


<style scoped>
/* Categorías como "pastillas" que se deslizan de costado en el celular */
.categories {
  display: flex;
  gap: 8px;
  padding: 12px 24px;
  background: #ffffff;
  border-bottom: 1px solid var(--borde);
  overflow-x: auto;
  scrollbar-width: none;
}

.categories::-webkit-scrollbar {
  display: none;
}

.category-btn {
  flex-shrink: 0;
  padding: 9px 18px;
  border-radius: 999px;
  border: 1px solid var(--borde);
  background: #ffffff;
  color: #374151;
  font-size: 0.92rem;
  font-weight: 600;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease, border-color 0.15s ease;
}

.category-btn:hover {
  border-color: #d1d5db;
  background: #f9fafb;
}

.category-btn[aria-selected="true"] {
  background: var(--texto);
  border-color: var(--texto);
  color: #ffffff;
}

@media (max-width: 600px) {
  .categories {
    padding: 10px 12px;
  }
}
</style>
