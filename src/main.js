import { createApp } from "vue";
import App from "./App.vue";
import "./styles.css";

import { createRouter, createWebHistory } from "vue-router";
import axios from "axios";

// Dirección del backend: en la demo sale de VITE_API_URL (Vercel); en local, el backend en el puerto 3000.
// Así no queda escrita a mano en cada pantalla.
axios.defaults.baseURL = import.meta.env.VITE_API_URL || "http://localhost:3000";

import Productos from "./components/Productos.vue";
import Usuarios from "./components/Usuarios.vue";
import AdminPanel from "./components/AdminPanel.vue";
import Login from "./components/Login.vue";
import Inicio from "./components/Inicio.vue";
import Reportes from "./components/Reportes.vue";  
import CajeroPanel from "./components/CajeroPanel.vue";
import CocinaPanel from "./components/CocinaPanel.vue";


// Rutas
const routes = [
  { path: "/", redirect: "/login" },
  { path: "/login", component: Login },
  { path: "/inicio", component: Inicio },
  { path: "/admin", component: AdminPanel },
  { path: "/cajero", component: CajeroPanel }, 
  { path: "/usuarios", component: Usuarios },
  { path: "/productos", component: Productos },
  { path: "/reportes", component: Reportes },
  { path: "/cocina", component: CocinaPanel },

];


const router = createRouter({
  history: createWebHistory(),
  routes
}); 


// PROTECCIÓN DE RUTAS
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem("token");
  const rol = localStorage.getItem("rol");

  const rolesPermitidosInicio = ["admin", "empleado", "cajero", "cocina"];

  // Proteger /inicio
  if (to.path === "/inicio") {
    if (!token) return next("/login");
    if (!rolesPermitidosInicio.includes(rol)) return next("/login");
  }

  // Proteger rutas admin
  if (to.path === "/admin") {
    if (!token) return next("/login");
    if (rol !== "admin") return next("/inicio");
  }

  // Proteger ruta cajero
  if (to.path === "/cajero") {
    if (!token) return next("/login");
    if (rol !== "cajero") return next("/inicio");
}


  if (to.path === "/usuarios") {
    if (!token) return next("/login");
    if (rol !== "admin") return next("/inicio");
  }

  if (to.path === "/productos") {
    if (!token) return next("/login");
    if (rol !== "admin") return next("/inicio");
  }

  if (to.path === "/reportes") {  
    if (!token) return next("/login");
    if (rol !== "admin") return next("/inicio");
  }

  
  if (to.path === "/login" && token) {
  if (rol === "admin") return next("/admin");
  if (rol === "cajero") return next("/cajero");
  if (rol === "cocina") return next("/cocina");
  return next("/inicio");
}


  // Proteger ruta cocina
  if (to.path === "/cocina") {
  if (!token) return next("/login");
  if (rol !== "cocina" && rol !== "admin") return next("/inicio");
}



  next();
});

// Montar app
createApp(App).use(router).mount("#app");
