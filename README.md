# Prueba Técnica Full Stack - PAVAS S.A.S

Este proyecto es un sistema de control de alistamientos y reparaciones para un taller de motos. Está desarrollado con Node.js, Express, Sequelize y MySQL para el backend, y React (Vite) con React Router y Axios para el frontend.

## 1. Variables de Entorno

Antes de iniciar, es obligatorio configurar las credenciales de conexión. Crea un archivo llamado `.env` en la raíz de la carpeta del backend con la siguiente estructura:

PORT=3000
DB_HOST=127.0.0.1
DB_USER=root
DB_PASSWORD=
DB_NAME=motosdb

## 2. Instalación y Base de Datos

Primero, debes importar el script SQL proporcionado (archivo .sql) en tu gestor de base de datos MySQL (por ejemplo, phpMyAdmin) para crear la base de datos `motosdb` junto con sus tablas e información inicial.

Segundo, abre una terminal, navega hasta la carpeta del backend e instala las dependencias necesarias:
npm install

Tercero, abre una nueva terminal, navega hasta la carpeta del frontend e instala sus dependencias correspondientes:
npm install

## 3. Ejecución del Proyecto

Para probar el MVP funcional completo, es necesario levantar ambos servidores al mismo tiempo.

Paso 1: En la terminal del backend, ejecuta el servidor:
npm run dev

Paso 2: En la terminal del frontend, levanta la interfaz:
npm run dev

El servidor backend estará escuchando peticiones en http://localhost:3000 y la interfaz gráfica de React estará disponible en http://localhost:5173 para su evaluación.