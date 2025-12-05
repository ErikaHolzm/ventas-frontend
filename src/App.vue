<script setup>
import Inicio from './components/Inicio.vue'
</script>

<template>
  <main id="app-root">
    <Inicio />
  </main>
</template>

<style>
body {
  margin: 0;
  font-family: Arial, sans-serif;
}

/* Que el main ocupe toda la pantalla */
#app-root {
  min-height: 100vh;
  display: block;
}
</style>



