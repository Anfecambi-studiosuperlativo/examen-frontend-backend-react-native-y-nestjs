ENTREGABLE JORGE RIOS - FELIPE CAMBINDO 

# 🏍️ Sistema de Gestión de Motocicletas - API & App Móvil

Este proyecto consiste en una aplicación móvil e interfaz web desarrollada en **React Native (Expo)** bajo el patrón arquitectónico **MVVM**, la cual consume una API REST propia e independiente construida con **NestJS**. El sistema permite listar, gestionar y almacenar registros de motocicletas incluyendo la subida local de archivos multimedia.

---

## 🛠️ Stack Tecnológico Utilizado

* **Backend:** NestJS, TypeScript, Multer (Gestión de Archivos).
* **Frontend:** React Native, Expo Router, TypeScript.
* **Arquitectura:** MVVM (Model-View-ViewModel) implementado mediante Custom Hooks de React.

---

## 💾 Carga del Banco de Datos (Local Multimedia Storage)

Puesto que el backend está diseñado para producción local e independiente, **el almacenamiento y la carga de imágenes se gestiona de manera local**. Cuando se añade un nuevo registro a través de peticiones HTTP en herramientas como Postman, los archivos de imagen son procesados por el servidor NestJS y almacenados físicamente en el directorio del backend, exponiendo las URLs estáticas correspondientes de manera local.

A continuación, se detalla el catálogo base inicial cargado en el sistema:

### 1. Pulsar 200 NS
* **Marca:** Pulsar
* **Modelo:** 2015
* **Color:** Negra
* **Almacenamiento de imagen:** Local (`/uploads/motos_nuevas_cali_pulsar.jpg`)
* **Descripción:** Motocicleta urbana de alto rendimiento y agilidad, ideal para la movilidad diaria con excelente autonomía.

### 2. Yamaha XR
* **Marca:** Yamaha
* **Modelo:** 2024
* **Color:** Roja
* **Almacenamiento de imagen:** Local (`/uploads/yamaha_xr_roja.jpg`)
* **Descripción:** Enfoque todoterreno con suspensiones de largo recorrido, optimizada para terrenos difíciles y aventura.

### 3. Honda CB
* **Marca:** Honda
* **Modelo:** 2023
* **Color:** Azul
* **Almacenamiento de imagen:** Local (`/uploads/honda_cb_azul.jpg`)
* **Descripción:** Estilo deportivo naked con ingeniería de alta fiabilidad, excelente respuesta en carretera y ergonomía confortable.

---

## 🚀 Instrucciones de Ejecución

### Backend (NestJS)
1. Instalar dependencias: `npm install`
2. Iniciar servidor de desarrollo: `npm run start:dev`
3. El servidor correrá localmente en el puerto `3000`.

### Frontend (React Native - Expo)
1. Instalar dependencias: `npm install`
2. Configurar la IPv4 local de la máquina en el ViewModel (`useBikes.ts`).
3. Iniciar el entorno: `npx expo start -c`
