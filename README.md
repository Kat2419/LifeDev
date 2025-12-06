# 🌟 LifeDev - Agenda Híbrida para Desarrolladores

Una aplicación web moderna que combina la gestión de tareas técnicas y personales, diseñada especialmente para desarrolladores que buscan organizar su vida profesional y personal en un solo lugar.

## 🚀 Características

### 📋 Gestión de Tareas
- Crear, editar y eliminar tareas
- Categorías personalizadas: Trabajo, Estudio, Personal, Salud, Hogar, Finanzas, Lectura, Proyectos
- Estados de tareas: Pendiente, En Progreso, Completa
- Niveles de prioridad: Alta, Media, Baja
- Filtros por categoría y estado
- Persistencia local con localStorage

### 📊 Dashboard
- Progreso diario visualizado con gráfico circular
- Estadísticas de tareas por categoría
- Resumen general de todas las tareas
- Contador de tareas completadas, en progreso y pendientes

### 📰 Noticias de Tecnología
- Integración con News API
- Noticias actualizadas sobre tecnología, programación y desarrollo
- Interfaz de tarjetas con imágenes y enlaces
- Botón de actualización manual

## 🛠️ Tecnologías Utilizadas

- **React 18** - Framework de UI
- **Vite** - Build tool y dev server
- **Context API** - Gestión de estado global
- **Axios** - Peticiones HTTP
- **UUID** - Generación de IDs únicos
- **News API** - API de noticias
- **CSS Modules** - Estilos componetizados
- **LocalStorage** - Persistencia de datos

## 📦 Instalación

1. Clona el repositorio:
```bash
git clone <tu-repositorio>
cd lifedev-app
```

2. Instala las dependencias:
```bash
npm install
```

3. Configura tu API key de News API:
   - Regístrate en [https://newsapi.org/register](https://newsapi.org/register)
   - Copia tu API key
   - Crea un archivo `.env` en la raíz del proyecto:
   ```
   VITE_NEWS_API_KEY=tu_api_key_aqui
   ```

4. Inicia el servidor de desarrollo:
```bash
npm run dev
```

5. Abre tu navegador en `http://localhost:5173`

## 📁 Estructura del Proyecto

```
src/
├── components/
│   ├── TaskManager/          # Componentes de gestión de tareas
│   │   ├── TaskList.jsx
│   │   ├── TaskItem.jsx
│   │   ├── TaskForm.jsx
│   │   └── CategoryFilter.jsx
│   ├── Dashboard/            # Componentes del dashboard
│   │   └── DailyProgress.jsx
│   └── News/                 # Componentes de noticias
│       ├── NewsFeed.jsx
│       └── NewsCard.jsx
├── context/
│   └── TaskContext.jsx       # Context API para estado global
├── hooks/                    # Custom hooks (futuro)
├── services/
│   └── newsApi.js           # Servicios de API
├── utils/
│   ├── categories.js        # Configuración de categorías
│   └── localStorage.js      # Helpers de localStorage
├── App.jsx                  # Componente principal
├── App.css                  # Estilos principales
└── index.css               # Estilos globales
```

## 🎨 Características de UX/UI

- Diseño moderno con gradientes y sombras
- Interfaz responsive para móviles y desktop
- Animaciones suaves en hover y transiciones
- Sistema de colores consistente por categoría
- Feedback visual inmediato para todas las acciones
- Estados de carga y error claramente comunicados

## 🔧 Scripts Disponibles

```bash

npm run dev

npm run build

npm run preview

npm run lint
```

## 📝 Uso

### Crear una Tarea
1. Haz clic en "Nueva Tarea"
2. Completa el formulario con título, descripción, categoría, prioridad y estado
3. Haz clic en "Crear Tarea"

### Filtrar Tareas
- Usa los botones de categoría para filtrar por tipo de tarea
- Usa los botones de estado para ver solo pendientes, en progreso o completadas

### Ver Dashboard
- Navega a la pestaña "Dashboard" para ver tu progreso diario
- Observa las estadísticas por categoría
- Revisa el resumen general de todas tus tareas

### Leer Noticias
- Navega a la pestaña "Noticias"
- Explora las últimas noticias de tecnología
- Haz clic en "Leer más" para ver el artículo completo
- Usa el botón "Actualizar" para obtener nuevas noticias

## 🌐 API Utilizada

**News API** - [https://newsapi.org/](https://newsapi.org/)
- Plan gratuito: 100 requests por día
- Búsqueda de noticias en español
- Filtrado por categoría y términos de búsqueda

## 🚀 Próximas Mejoras

- [ ] Autenticación de usuarios
- [ ] Sincronización en la nube
- [ ] Recordatorios y notificaciones
- [ ] Modo oscuro
- [ ] Exportar tareas a CSV/PDF
- [ ] Integración con calendarios
- [ ] Estadísticas avanzadas y gráficos
- [ ] Pomodoro timer integrado
- [ ] Etiquetas personalizadas

## 📄 Licencia

Este proyecto fue creado como parte de un proyecto final académico.

## 👨‍💻 Autor

Desarrollado con ❤️ para combinar desarrollo profesional y crecimiento personal.

---

**LifeDev** - Donde el código se encuentra con la vida diaria 🌟
