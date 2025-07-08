# Proyecto: 25 Solicitudes HTTP con JSON Server

Este proyecto incluye **25 peticiones HTTP** usando `json-server` y `fetch`

---

## 📦 Requisitos

- Tener instalado **Node.js**
- Tener instalado **json-server**

Puedes instalar `json-server` globalmente con el siguiente comando:

```bash
npm install -g json-server
```

--- 

## 📁 Archivos del proyecto

-db.json: Base de datos con usuarios (usuarios) y tareas (tareas)

-script.js: Contiene las 25 solicitudes HTTP (GET, POST, PUT, PATCH, DELETE)

-README.md: Este archivo de instrucciones

---

## ▶️ Cómo ejecutar el servidor

1. Abre una terminal en el archivo db.json

2. Ejecuta el siguiente comando:

```bash
json-server --watch db.json --port 3000
```

3. Abre tu navegador y asegúrate de que funciona accediendo a:

```bash
http://localhost:3000/usuarios
http://localhost:3000/tareas
```

---

## 👨‍💻 Autor

**Vanessa Gomez Lopez**