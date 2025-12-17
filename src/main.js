import { createApp } from "vue";
import App from "./App.vue";
import "./styles.css";

import { createRouter, createWebHistory } from "vue-router";

// ✨ IMPORTAMOS tus vistas existentes
import Login from "./components/Login.vue";
import Inicio from "./components/Inicio.vue";

// ✨ DEFINIMOS LAS RUTAS AQUÍ MISMO (sin crear otro archivo)
const routes = [
  { path: "/", redirect: "/login" },
  { path: "/login", component: Login },
  { path: "/inicio", component: Inicio }
];

// ✨ CREAMOS EL ROUTER AQUÍ MISMO
const router = createRouter({
  history: createWebHistory(),
  routes
});

// ✨ PROTECCIÓN DE RUTA (opcional)
router.beforeEach((to, from, next) => {
  const role = localStorage.getItem("role");

  if (to.path === "/inicio" && !role) {
    return next("/login");
  }

  next();
});

// ✨ MONTAMOS LA APP CON ROUTER
createApp(App)
  .use(router)
  .mount("#app");

