# Sistema de Ventas — Frontend

Sistema de ventas para un local de comida rápida, con un panel distinto para cada rol: **cajero** (arma y cobra pedidos), **cocina** (los prepara y cambia su estado) y **admin** (productos, usuarios y reporte del día).

**[Demo en línea](https://ventas-frontend-nu.vercel.app)** · [Backend (API en Node.js)](https://github.com/ErikaHolzm/ventas-backend)

## Probar la demo

En la pantalla de inicio de sesión hay un botón para entrar con cada rol, o se puede crear una cuenta (queda como cajero).

| Rol | Email | Contraseña |
| --- | --- | --- |
| Admin | `admin.demo@example.com` | `AdminDemo-2026` |
| Cajero | `cajero.demo@example.com` | `CajeroDemo-2026` |
| Cocina | `cocina.demo@example.com` | `CocinaDemo-2026` |

Para ver el recorrido completo: como cajero agregá productos y cobrá el pedido, como cocina pasalo a «en proceso» y «entregado», y como admin mirá el reporte del día.

## Qué hace

- **Punto de venta:** 29 productos en 5 categorías, orden con cantidades (+ / −) y total, y cobro en un cartel propio eligiendo efectivo, débito, crédito o transferencia.
- **Cocina:** lista de pedidos pendientes y en proceso, con su detalle.
- **Admin:** alta, edición, baja y reactivación de productos; gestión de usuarios y roles; reporte del día por estado y por método de pago.
- Rutas protegidas según el rol guardado al iniciar sesión.

## Tecnologías

Vue 3, Vue Router, Axios y Vite. Publicado en Vercel; la dirección del backend sale de la variable `VITE_API_URL`.

## Cómo correrlo

```bash
npm install
npm run dev        # usa el backend local en http://localhost:3000
```

Para apuntar a otro backend, creá un archivo `.env` con `VITE_API_URL=https://tu-backend.vercel.app`.

## Hallazgos de pruebas

| Caso probado | Resultado | Estado |
| --- | --- | --- |
| Abrir la demo publicada | No funcionaba: la dirección del backend estaba escrita como `localhost` en 25 lugares | Corregido: una sola variable de entorno |
| Entrar a la demo sin cuenta | No había forma de saber con qué usuario probar cada rol | Corregido: botones de acceso para admin, cajero y cocina |
| Usar el punto de venta en el celular | La pantalla no se podía desplazar (el `body` tenía `overflow: hidden`): solo se veían los primeros productos y nunca la orden | Corregido, con una barra fija que muestra el total y lleva a la orden |
| Cobrar | Había que escribir el método de pago en un `prompt` del navegador y un error de tipeo cancelaba el cobro | Corregido: cartel con los 4 métodos para elegir |
| Bajar la cantidad de un producto en la orden | Solo se podía borrar el ítem entero | Corregido: botones + y − |
| Fotos de productos | Algunas tenían marca de agua de bancos de imágenes y una no cargaba (el sitio de origen la bloqueaba) | Corregido: fotos de Unsplash |
| Número de pedido en la base en la nube | Saltaba de #24 a #30023 (TiDB reserva los números de a bloques) | Corregido: tabla con `AUTO_ID_CACHE = 1` |
