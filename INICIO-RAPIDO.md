# 🚀 GUÍA RÁPIDA DE INICIO

## ⚡ 3 Pasos Para Personalizar

### 1. **FOTOS** (5 minutos)
Reemplaza estas 6 imágenes en `assets/img/`:
- `photo1.jpg` - `photo6.jpg`

Con tus fotos favoritas de ustedes dos.

---

### 2. **MENSAJE** (10 minutos)
Abre `index.html` y busca los marcadores `✏️`:

- **Línea 80:** Cambia `[NOMBRE DE ELLA]` por su nombre
- **Línea 90-100:** Escribe tu mensaje personal
- **Línea 105:** Tu pregunta especial para el 14
- **Línea 111:** Cambia `[TU NOMBRE]` por tu nombre
- **Líneas 130-175:** Describe cada foto
- **Líneas 190-230:** Edita su historia de amor (fechas y momentos)

---

### 3. **CONTADOR** (1 minuto)
Abre `assets/js/main.js` línea 10:

```javascript
// Cambia la fecha por el día que se hicieron novios
const relationshipStartDate = new Date(2025, 4, 15);
//                                      ⬆️   ⬆️  ⬆️
//                                      Año  Mes Día
// IMPORTANTE: El mes va de 0-11 (Enero=0, Feb=1, etc)
```

**Ejemplos:**
- 15 de Mayo de 2025 = `new Date(2025, 4, 15)`
- 1 de Enero de 2026 = `new Date(2026, 0, 1)`
- 25 de Diciembre de 2025 = `new Date(2025, 11, 25)`

---

## 🎵 PASO OPCIONAL: Música

**Tu canción elegida:** Fly Me To The Moon - Frank Sinatra  
https://www.youtube.com/watch?v=KtlgYxa6BMU

### Cómo agregar:

1. **Descarga el audio de YouTube:**
   - Ve a https://ytmp3.nu/ o https://www.y2mate.com/
   - Pega el link del video
   - Descarga como MP3

2. **Prepara el archivo:**
   - Renombra a `background.mp3`
   - Colócala en `assets/music/background.mp3`

**Ver instrucciones detalladas:** `assets/music/INSTRUCCIONES.md`

---

## 🧪 PROBAR LOCALMENTE

Simplemente abre `index.html` en tu navegador.

**Tips:**
- Prueba en tu teléfono (ella lo verá ahí)
- Verifica que las fotos se vean bien
- Comprueba que el contador calcule bien
- Lee tu mensaje para corregir typos

---

## 🚀 SUBIR A VERCEL

### Opción Fácil (GitHub + Vercel)

```bash
# En la carpeta del proyecto:
git init
git add .
git commit -m "Carta para mi novia 💜"

# Sube a GitHub (crea un repo primero en github.com)
git remote add origin https://github.com/TU_USUARIO/TU_REPO.git
git push -u origin main

# Luego en vercel.com:
# 1. Click "Import Project"
# 2. Conecta con GitHub
# 3. Selecciona tu repo
# 4. Click "Deploy"
```

¡Listo! Tendrás una URL como: `tu-carta.vercel.app`

---

## ✅ CHECKLIST ANTES DE ENVIAR

- [ ] Las 6 fotos están cambiadas
- [ ] El mensaje está personalizado con sus nombres
- [ ] La timeline tiene sus fechas reales
- [ ] El contador calcula bien los días
- [ ] Probaste en tu celular
- [ ] Revisaste que no haya errores de escritura
- [ ] (Opcional) Agregaste música

---

## 💜 ¡ENVÍALO EL 14 DE FEBRERO!

Comparte el link con un mensaje bonito. También puedes:
- Imprimir un QR code del link
- Agregarlo a una tarjeta física
- Enviarlo en la mañana del 14

---

**¿Necesitas más ayuda?** 
Lee el [README.md](README.md) completo para instrucciones detalladas.

---

**Desarrollado por Diego Ramos Gonzales 💜**  
*San Valentín 2026 - Hecho con amor para Christina*
