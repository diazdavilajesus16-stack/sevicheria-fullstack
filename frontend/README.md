Cevichería El Sabor Marino (Fullstack Django + React + Vite + Docker)

Aplicación web moderna para la gestión de una cevichería, con interfaz interactiva en React, animaciones marinas y sistema de pedidos. Ahora lista para ejecutarse con Docker.

Vista previa

¡Explora la experiencia marina en tu pantalla!

Características

🐟 Animaciones marinas (peces, burbujas, algas)

🍽️ Menú interactivo de platos

🛒 Carrito de compras dinámico con React

🎨 Diseño moderno y atractivo

📱 Responsive (celulares y tablets)

⚡ Interfaz rápida gracias a React + Vite

🐳 Ejecución completa con Docker

Tecnologías usadas
Tecnología	Descripción
🐍 Python	Backend con Django
🌐 HTML5	Estructura web básica
🎨 CSS3	Estilos y animaciones
⚡ JavaScript	Interactividad general
⚛ React	Frontend SPA dinámico
⚡ Vite	Bundler para React
🐳 Docker	Contenedores Backend + Frontend
Estructura del proyecto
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
│   │   └── vite.svg
│   ├── src/
│   │   ├── assets/
│   │   ├── App.css
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
│
│── docker-compose.yml
│── Dockerfile
│── README.md
Instalación y ejecución con Docker

1️⃣ Clonar el repositorio:

git clone https://github.com/diazdavilajesus16-stack/Sevicheria-Mar-sabroso.git
cd Sevicheria-Mar-sabroso

2️⃣ Construir y levantar los contenedores:

docker-compose up --build

Esto hará todo: instalar dependencias, construir la app React y levantar Django + React juntos.

3️⃣ Acceder a las aplicaciones:

Frontend (React): http://localhost:5173/


Los contenedores están conectados y listos para comunicación vía API REST.

Nota: Para que React consuma datos de Django, asegúrate de tener CORS configurado (django-cors-headers) y crear tus vistas JSON o API REST.

Próximas mejoras

💳 Integración de pagos

🔐 Sistema de autenticación de usuarios

📦 Gestión avanzada de pedidos

☁️ Despliegue en servidor cloud (Render / Railway)

🐙 Animaciones más interactivas con React y CSS

Autor

Teresa Diaz 💙
📍 Perú
💻 Estudiante de Ingeniería de Software SENATI

Frase del proyecto

"El mejor sabor del mar, ahora en la web" 🌊🐟
