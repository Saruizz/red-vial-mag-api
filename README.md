# Red Vial Magdalena

Plataforma Multi-tenant para la gestión de infraestructura vial de los municipios del Magdalena. 

Este proyecto contiene un backend (Node.js + Express) y un frontend (Angular).

## Prerrequisitos

* Node.js v20.11.x (ver `.nvmrc`)
* PostgreSQL con extensión PostGIS (`CREATE EXTENSION postgis;`)
* Manejador de paquetes npm

## Guía Rapida - Backend

1. **Instalar dependencias:**
   ```bash
   cd backend
   npm install
   ```
2. **Configurar el entorno:**
   Copia el archivo `.env.example` como `.env` en la carpeta `backend/` y configura tus variables de entorno, en especial la conexión a tu base de datos PostgreSQL.
   ```bash
   cp .env.example .env
   ```
3. **Migraciones:**
   La base de datos se crea a partir de las migraciones, ejecuta:
   ```bash
   npx sequelize-cli db:migrate
   ```
4. **Ejecutar el servicio:**
   ```bash
   npm run dev
   ```

## Estándares de Código
Este proyecto utiliza `Husky`, `Prettier` y `ESLint` para asegurar el formato y calidad de código antes de cada commit.
