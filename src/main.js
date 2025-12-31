import { createApp } from "vue";
import App from "./App.vue";
import "./styles.css";

import { createRouter, createWebHistory } from "vue-router";

// Vistas
import Login from "./components/Login.vue";
import Inicio from "./components/Inicio.vue";

// Rutas
const routes = [
  { path: "/", redirect: "/login" },
  { path: "/login", component: Login },
  { path: "/inicio", component: Inicio }
];

// Router
const router = createRouter({
  history: createWebHistory(),
  routes
});

// 🔐 PROTECCIÓN DE RUTAS
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem("token");
  const rol = localStorage.getItem("rol"); // 👈 OJO: "rol", no "role"

  const rolesPermitidosInicio = ["admin", "empleado", "cajero"];

  // Proteger /inicio
  if (to.path === "/inicio") {
    if (!token) {
      return next("/login");
    }

    if (!rolesPermitidosInicio.includes(rol)) {
      return next("/login");
    }
  }

  // Si ya está logueada, no volver a login
  if (to.path === "/login" && token) {
    return next("/inicio");
  }

  next();
});

// Montar app
createApp(App)
  .use(router)
  .mount("#app");

