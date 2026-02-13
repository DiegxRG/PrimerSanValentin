# 💜 Carta de San Valentín Premium

Una experiencia romántica e interactiva para tu pareja en su primer San Valentín juntos.

## ✨ Características

- 🎨 **Tema Morado Elegante** - Diseño premium con colores románticos
- 📸 **Galería de 6 Fotos** - Carrusel interactivo con efecto polaroid
- 💌 **Mensaje Personalizado** - Espacio para tu carta de amor
- ⏱️ **Timeline Romántico** - Historia de su relación
- 🎵 **Música de Fondo** - Melodía suave y relajante (opcional)
- 📱 **100% Responsive** - Optimizado para móviles y desktop
- ✨ **Animaciones Premium** - Pétalos cayendo, corazones flotantes
- 💜 **Contador de Días Juntos** - Calculado automáticamente

## 🎯 Cómo Personalizar

### 1️⃣ Agregar tus Fotos

Reemplaza las imágenes placeholder en la carpeta `assets/img/`:

- `photo1.jpg` → Tu primera foto especial
- `photo2.jpg` → Tu segunda foto especial
- `photo3.jpg` → Tu tercera foto especial
- `photo4.jpg` → Tu cuarta foto especial
- `photo5.jpg` → Tu quinta foto especial
- `photo6.jpg` → Tu sexta foto especial

**Formatos soportados:** JPG, PNG, WEBP
**Tamaño recomendado:** 800x800px (o cualquier tamaño cuadrado)

### 2️⃣ Editar el Mensaje Personal

Abre `index.html` y busca las siguientes secciones marcadas con comentarios `✏️`:

```html
<!-- Línea ~80: Nombres -->
<span class="highlight">[NOMBRE DE ELLA]</span>
<span class="name">[TU NOMBRE]</span>

<!-- Línea ~90-100: Tu mensaje personal -->
[AQUÍ PUEDES AGREGAR TU MENSAJE PERSONAL...]

<!-- Línea ~105: Pregunta especial para el 14 -->
¿Quieres ser mi cita para este San Valentín...?
```

### 3️⃣ Personalizar la Timeline

Busca la sección `<!-- ✏️ PERSONALIZA ESTOS MOMENTOS -->` (línea ~170) y edita:

- Fechas importantes
- Descripciones de momentos especiales
- Cómo se conocieron
- Primera cita
- Día que se hicieron novios

### 4️⃣ Configurar el Contador de Días

Abre `assets/js/main.js` y edita la línea ~10:

```javascript
// Formato: new Date(AÑO, MES-1, DÍA)
// Ejemplo: 15 de Mayo de 2025 = new Date(2025, 4, 15)
const relationshipStartDate = new Date(2025, 4, 15); // CAMBIAR ESTA FECHA
```

### 5️⃣ Agregar Música de Fondo (Opcional)

1. Coloca tu archivo MP3 en `assets/music/background.mp3`
2. Formatos soportados: MP3
3. Recomendación: archivo de 3-4 minutos, 128kbps

Si no agregas música, la tarjeta funcionará perfectamente sin ella.

### 6️⃣ Editar Pies de Foto

En `index.html`, busca cada `<div class="photo-caption">` y describe el momento:

```html
<div class="photo-caption">
    Nuestra primera foto juntos 💜
</div>
```

## 🚀 Cómo Probar Localmente

### Opción 1: Abrir directamente
Simplemente abre `index.html` en tu navegador.

### Opción 2: Servidor local (Recomendado)
```bash
# Usando Python
python -m http.server 8000

# Usando Node.js
npx serve .

# Luego abre: http://localhost:8000
```

## 📤 Deployment en Vercel

### Método 1: Desde GitHub (Recomendado)

1. Sube el proyecto a GitHub:
   ```bash
   git init
   git add .
   git commit -m "💜 Carta San Valentín"
   git remote add origin [TU_REPO_URL]
   git push -u origin main
   ```

2. Ve a [vercel.com](https://vercel.com)
3. Click en "Import Project"
4. Selecciona tu repositorio
5. Click "Deploy"
6. ¡Listo! Obtendrás una URL como `tu-proyecto.vercel.app`

### Método 2: Vercel CLI

```bash
npm install -g vercel
cd carta-san-valentin
vercel
```

### Método 3: Drag & Drop

1. Ve a [vercel.com/new](https://vercel.com/new)
2. Arrastra la carpeta del proyecto
3. Click "Deploy"

## 🎨 Personalización Avanzada

### Cambiar Colores

Edita las variables CSS en `assets/css/style.css` (líneas 10-20):

```css
:root {
  --primary-purple: #9B59B6;    /* Color principal */
  --light-purple: #D7BDE2;      /* Color claro */
  --dark-purple: #6C3483;       /* Color oscuro */
  --accent-pink: #F8BBD0;       /* Acento rosa */
}
```

### Desactivar Partículas

En `assets/js/main.js`, comenta o elimina la línea ~55:

```javascript
// startParticles(); // Comentar esta línea
```

### Auto-Avanzar en Galería

Descomenta las líneas ~250-252 en `assets/js/main.js`:

```javascript
// Cambia automáticamente cada 5 segundos
setInterval(() => {
    goToSlide(currentIndex + 1);
}, 5000);
```

## 🌟 Características Especiales

### Easter Eggs
- Haz click 3 veces en el título para mensajes secretos 💜
- Click en las fotos para verlas en tamaño completo
- Swipe en móvil para navegar la galería

### Efectos Visuales
- Pétalos de rosa cayendo
- Corazones flotantes 💜
- Animaciones suaves al hacer scroll
- Glassmorphism en las tarjetas

## 📱 Optimización Mobile

El diseño está optimizado para:
- iPhone (375px - 428px)
- Android (360px - 414px)
- Tablets (768px - 1024px)
- Desktop (1024px+)

## 🔧 Estructura del Proyecto

```
carta-san-valentin/
├── index.html              # Página principal
├── vercel.json            # Configuración de Vercel
├── README.md              # Este archivo
├── assets/
│   ├── css/
│   │   └── style.css      # Estilos y animaciones
│   ├── js/
│   │   └── main.js        # Interactividad
│   ├── img/
│   │   ├── favicon.png
│   │   ├── photo1.jpg     # Reemplazar con tus fotos
│   │   ├── photo2.jpg
│   │   ├── photo3.jpg
│   │   ├── photo4.jpg
│   │   ├── photo5.jpg
│   │   └── photo6.jpg
│   └── music/
│       └── background.mp3 # Tu música (opcional)
```

## 💡 Tips

1. **Fotos de Alta Calidad:** Usa las mejores fotos que tengas
2. **Mensaje del Corazón:** Sé auténtico y romántico
3. **Música Especial:** Usa "su canción" o una melodía significativa
4. **Timeline Real:** Incluye fechas y momentos reales
5. **Prueba en Mobile:** Tu pareja probablemente lo verá en su teléfono
6. **Comparte con Amor:** Envía el link con un mensaje bonito

## 🎁 Sugerencias de Uso

- Envíalo el 14 de febrero en la mañana ☀️
- Acompáñalo con flores o un regalo 💐
- Agrégalo a una tarjeta física con el QR
- Úsalo como invitación para una cita especial

---

## ❤️ Creado por Diego Ramos Gonzales

Esta carta fue desarrollada con amor para hacer de tu San Valentín algo inolvidable.

**Desarrollador:** Diego Ramos Gonzales  
**Año:** 2026  
**Propósito:** Una experiencia romántica premium para Christina

---

*Hecho con 💜 por Diego Ramos Gonzales - San Valentín 2026*
