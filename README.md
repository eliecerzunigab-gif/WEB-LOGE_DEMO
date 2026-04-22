# Web Santo Bucalemu

Sitio web moderno y responsive para el emprendimiento de alojamientos "Santo Bucalemu", ubicado en la Región del Maule, Chile.

## Características

- **Diseño moderno y atractivo**: Interfaz limpia con colores que evocan naturaleza y tranquilidad
- **Totalmente responsive**: Se adapta a todos los dispositivos (móviles, tablets, desktop)
- **Galería interactiva**: Muestra las 20 imágenes disponibles del recinto con modal para vista ampliada
- **Sección de cabañas**: Presenta 3 tipos de cabañas con características detalladas
- **Formulario de reservas**: Con validación en tiempo real y fechas inteligentes
- **Integración con WhatsApp**: Botón directo para contactar por WhatsApp
- **Animaciones suaves**: Efectos al hacer scroll y transiciones elegantes
- **Navegación intuitiva**: Menú fijo con scroll suave entre secciones

## Estructura de archivos

```
WEB_LOGE/
├── index.html          # Página principal
├── css/
│   └── style.css      # Estilos principales
├── js/
│   └── script.js      # Funcionalidad JavaScript
├── Imagenes/          # 20 imágenes del recinto
└── README.md          # Este archivo
```

## Tecnologías utilizadas

- **HTML5**: Estructura semántica
- **CSS3**: Variables CSS, Grid, Flexbox, animaciones
- **JavaScript (ES6)**: Interactividad y validaciones
- **Font Awesome**: Iconos
- **Google Fonts**: Tipografías Poppins y Playfair Display

## Funcionalidades implementadas

### 1. Navegación
- Menú responsive que se convierte en hamburguesa en móviles
- Header fijo que cambia de estilo al hacer scroll
- Scroll suave entre secciones

### 2. Galería de imágenes
- Carga progresiva de imágenes (6 iniciales + botón "Ver más")
- Modal con navegación (flechas, teclado, clic fuera)
- Overlay con información al pasar el mouse

### 3. Formulario de reservas
- Validación de campos obligatorios
- Validación de formato de email
- Fechas inteligentes (check-out mínimo 1 día después del check-in)
- Mensajes de éxito/error
- Reset automático después del envío

### 4. Optimizaciones
- **Performance**: Lazy loading de imágenes
- **Accesibilidad**: Navegación por teclado, etiquetas ARIA implícitas
- **SEO**: Estructura semántica, meta tags, alt text en imágenes
- **Cross-browser**: Compatible con navegadores modernos

## Personalización necesaria

Antes de publicar, se deben actualizar:

1. **Número de WhatsApp**: Reemplazar `569XXXXXXXXX` en todos los enlaces
2. **Información de contacto**: Actualizar teléfono y email reales
3. **Redes sociales**: Agregar enlaces reales a Facebook, Instagram, etc.
4. **Google Analytics**: Agregar código de seguimiento si es necesario
5. **Favicon**: Agregar icono personalizado

## Cómo usar

1. Abrir `index.html` en cualquier navegador moderno
2. Para desarrollo, se puede usar Live Server en VS Code
3. No se requieren dependencias externas (todas las librerías son CDN)

## Responsive Design

La web está optimizada para:
- **Móviles**: 320px - 480px
- **Tablets**: 481px - 768px  
- **Desktop**: 769px - 1200px+
- **Pantallas grandes**: 1200px+

## Compatibilidad

- Chrome 60+
- Firefox 55+
- Safari 11+
- Edge 79+
- Opera 50+

## Licencia

Este proyecto está creado para uso exclusivo de Santo Bucalemu.

## Contacto

Para soporte o modificaciones, contactar al desarrollador.

---

*Última actualización: Abril 2026*