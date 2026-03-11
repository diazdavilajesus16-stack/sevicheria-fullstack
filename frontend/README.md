# 🌊 Cevichería El Sabor Marino (Fullstack Django + React + Vite + Docker)

![Python](https://img.shields.io/badge/Python-3.x-blue)
![Django](https://img.shields.io/badge/Django-Framework-green)
![React](https://img.shields.io/badge/React-Frontend-cyan)
![Vite](https://img.shields.io/badge/Vite-Bundler-purple)
![Docker](https://img.shields.io/badge/Docker-Container-blue)

Aplicación web moderna para la gestión de una cevichería, con interfaz interactiva en React, animaciones marinas y sistema de pedidos. Ahora lista para ejecutarse con Docker.

---

## 🎯 Características

- 🐟 Animaciones marinas (peces, burbujas, algas)  
- 🍽️ Menú interactivo de platos  
- 🛒 Carrito de compras dinámico con React  
- 🎨 Diseño moderno y atractivo  
- 📱 Responsive (celulares y tablets)  
- ⚡ Interfaz rápida gracias a React + Vite  
- 🐳 Ejecución completa con Docker  

---

## 🛠 Tecnologías usadas

| Tecnología | Descripción |
|------------|------------|
| 🐍 Python  | Backend con Django |
| 🌐 HTML5   | Estructura web básica |
| 🎨 CSS3    | Estilos y animaciones |
| ⚡ JavaScript | Interactividad general |
| ⚛ React   | Frontend SPA dinámico |
| ⚡ Vite    | Bundler para React |
| 🐳 Docker  | Contenedores Backend + Frontend |

---

## 📁 Estructura del proyecto

```bash
SEVICHERIA/
│── backend/
│   ├── config/
│   ├── core/
│   ├── menu/
│   ├── db.sqlite3
│   ├── manage.py
│   └── requirements.txt
│
│── frontend/
│   ├── node_modules/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
│
│── docker-compose.yml
│── Dockerfile
│── README.md
🚀 Instalación y ejecución con Docker

1️⃣ Clonar el repositorio:

git clone https://github.com/diazdavilajesus16-stack/sevicheria-fullstack.git
cd sevicheria

2️⃣ Construir y levantar contenedores:

docker-compose up --build

3️⃣ Acceder a las aplicaciones:

Frontend (React): http://localhost:5173/

Backend (Django): http://localhost:8000/

Nota: Para que React consuma datos de Django, configura CORS y usa vistas JSON o API REST.

🔮 Próximas mejoras

💳 Integración de pagos

🔐 Sistema de autenticación de usuarios

📦 Gestión avanzada de pedidos

☁️ Despliegue en la nube (Render / Railway)

🐙 Animaciones más interactivas con React y CSS

👩‍💻 Autor

Teresa Diaz 💙
📍 Perú
💻 Estudiante de Ingeniería de Software SENATI

📝 Frase del proyecto

"El mejor sabor del mar, ahora en la web" 🌊🐟