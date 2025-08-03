# 📚 Retro Book Reader

Una aplicación web retro para leer archivos de texto con efecto de máquina de escribir, diseñada para recrear la experiencia de lectura de los años 80 y 90.

## ✨ Características

- **🎯 Carga de archivos**: Sube archivos .txt arrastrando y soltando o haciendo clic
- **⌨️ Efecto máquina de escribir**: El texto aparece letra por letra con velocidad variable
- **📄 Navegación por páginas**: Lee el texto en bloques de 500 caracteres por página
- **💾 Guardado automático**: El progreso se guarda automáticamente en localStorage
- **🎨 Diseño retro**: Tema oscuro con colores verde fosforescente y efectos CRT
- **⌨️ Controles de teclado**: Navega con las flechas o la barra espaciadora
- **📱 Responsive**: Funciona perfectamente en dispositivos móviles

## 🚀 Cómo usar

1. **Abrir la aplicación**: Simplemente abre `index.html` en tu navegador
2. **Cargar un archivo**: 
   - Arrastra y suelta un archivo .txt en el área de carga
   - O haz clic en "Seleccionar Archivo"
3. **Leer**: 
   - El texto aparecerá con efecto de máquina de escribir
   - Usa "Siguiente →" o "← Anterior" para navegar
   - O usa las flechas del teclado
4. **Controles de teclado**:
   - `Flecha izquierda` o `←`: Página anterior
   - `Flecha derecha` o `Espacio`: Página siguiente
   - `Home`: Reiniciar lectura

## 🎮 Controles avanzados

Puedes personalizar la experiencia desde la consola del navegador:

```javascript
// Cambiar velocidad de escritura (en milisegundos)
RetroBookReader.setTypingSpeed(30); // Más rápido
RetroBookReader.setTypingSpeed(100); // Más lento

// Cambiar caracteres por página
RetroBookReader.setCharactersPerPage(300); // Páginas más cortas
RetroBookReader.setCharactersPerPage(800); // Páginas más largas
```

## 🎨 Características del diseño

- **Tema retro**: Colores verde fosforescente sobre fondo negro
- **Efectos CRT**: Scanlines y efectos de monitor antiguo
- **Fuentes monoespaciadas**: VT323 y Share Tech Mono para autenticidad
- **Animaciones suaves**: Transiciones y efectos visuales
- **Modo oscuro**: Activado por defecto para mejor experiencia

## 💾 Persistencia de datos

La aplicación guarda automáticamente:
- El archivo cargado (nombre y contenido)
- La página actual donde te quedaste
- Los datos se restauran al recargar la página

## 🔧 Tecnologías utilizadas

- **HTML5**: Estructura semántica
- **CSS3**: Diseño retro con variables CSS y animaciones
- **JavaScript ES6+**: Funcionalidad completa sin dependencias
- **File API**: Lectura de archivos del navegador
- **localStorage**: Persistencia de datos

## 📱 Compatibilidad

- ✅ Chrome/Chromium
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Dispositivos móviles

## 🎯 Funcionalidades destacadas

### Efecto de máquina de escribir
- Velocidad variable según el carácter
- Pausas en signos de puntuación
- Cursor parpadeante auténtico

### Navegación inteligente
- División automática en páginas
- Corte inteligente en palabras o párrafos
- Barra de progreso visual

### Experiencia de usuario
- Drag & drop para cargar archivos
- Notificaciones de error elegantes
- Interfaz intuitiva y responsive

## 🚀 Instalación

1. Descarga todos los archivos en una carpeta
2. Abre `index.html` en tu navegador
3. ¡Listo para usar!

No se requiere servidor web ni instalación adicional.

## 📄 Estructura del proyecto

```
retro-book-reader/
├── index.html          # Página principal
├── styles.css          # Estilos retro
├── script.js           # Funcionalidad JavaScript
└── README.md           # Este archivo
```

## 🤝 Contribuciones

¡Las contribuciones son bienvenidas! Si tienes ideas para mejorar la aplicación, no dudes en:

1. Fork el proyecto
2. Crear una rama para tu feature
3. Commit tus cambios
4. Push a la rama
5. Abrir un Pull Request

## 📝 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

---

**¡Disfruta de la lectura retro!** 📚✨ 