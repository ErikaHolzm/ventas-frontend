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
.categories {
    display: flex;
    gap: 0;
    padding: 10px 15px;
    background: #ffffff; 
    border-bottom: 1px solid #ddd;
    overflow-x: auto;
}

.category-btn {
    background: #ffffff;
    color: #666;
    border: 1px solid #e0e0e0;
    border-right: none;
    padding: 12px 20px;
    cursor: pointer;
    font-size: 14px;
    font-weight: 500;
    transition: all 0.2s ease;
    text-transform: capitalize;
    display: flex;
    align-items: center;
    gap: 8px;
}

.category-btn:first-child {
    border-top-left-radius: 6px;
    border-bottom-left-radius: 6px;
}

.category-btn:last-child {
    border-right: 1px solid #e0e0e0;
    border-top-right-radius: 6px;
    border-bottom-right-radius: 6px;
}

.category-btn:hover {
    background-color: #f5f5f5;
}

.category-btn[aria-selected="true"] {
    background-color: #d9534f;
    color: white;
    font-weight: 700;
    border-color: #d9534f;
    z-index: 1;
    position: relative;
}

.category-btn[aria-selected="true"]:hover {
    background-color: #c9302c;
}

/* ---------------------------
   MEDIA QUERY – Tablets 600–1024px
--------------------------- */
@media (min-width: 600px) and (max-width: 1024px) {
  .categories {
    padding: 12px 20px;
    gap: 6px;
    overflow-x: auto;
    white-space: nowrap;
  }

  .category-btn {
    padding: 14px 22px;
    font-size: 15px;
  }
}

/* ---------------------------
   MEDIA QUERY – Tablets grandes 900–1200px
--------------------------- */
@media (min-width: 900px) and (max-width: 1200px) {
  .categories {
    padding: 15px 25px;
  }

  .category-btn {
    padding: 16px 26px;
    font-size: 16px;
  }
}
</style>
