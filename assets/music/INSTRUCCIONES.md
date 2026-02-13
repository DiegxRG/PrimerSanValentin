# 🎵 CÓMO AGREGAR MÚSICA DE YOUTUBE

## Tu Canción Elegida
**Fly Me To The Moon - Frank Sinatra**  
🔗 https://www.youtube.com/watch?v=KtlgYxa6BMU

---

## 📥 Paso 1: Descargar el Audio de YouTube

### Opción A: Usando un Sitio Web (Más Fácil)

1. Ve a uno de estos sitios:
   - **https://ytmp3.nu/** (Recomendado)
   - **https://www.y2mate.com/**
   - **https://yt1s.com/**

2. Pega el link de YouTube:
   ```
   https://www.youtube.com/watch?v=KtlgYxa6BMU
   ```

3. Selecciona formato **MP3**

4. Click en "Convertir" o "Download"

5. Descarga el archivo

### Opción B: Usando yt-dlp (Técnico)

Si tienes Python instalado:

```bash
# Instalar yt-dlp
pip install yt-dlp

# Descargar solo audio en MP3
yt-dlp -x --audio-format mp3 https://www.youtube.com/watch?v=KtlgYxa6BMU
```

---

## 📂 Paso 2: Preparar el Archivo

1. **Renombra** el archivo descargado a:
   ```
   background.mp3
   ```

2. **Mueve** el archivo a esta carpeta:
   ```
   c:\Users\diego\Desktop\carta-san-valentin\assets\music\background.mp3
   ```

---

## ✅ Paso 3: Verificar

1. Abre `index.html` en tu navegador

2. Click en el sobre para abrirlo

3. Espera unos segundos - la música debería empezar a sonar

4. Verifica el botón de control 🎵 en la esquina inferior derecha

**Nota:** Algunos navegadores bloquean el auto-play de música. Si no suena automáticamente, solo haz click en el botón 🎵 para activarla.

---

## 🎛️ Ajustar Volumen (Opcional)

Si quieres que la música suene más bajita desde el inicio, edita `assets/js/main.js`:

```javascript
// Busca esta línea (aproximadamente línea 145)
const music = document.getElementById('bgMusic');

// Agrega esta línea justo después:
music.volume = 0.5; // 0.5 = 50% volumen (0.0 a 1.0)
```

---

## 🔧 Solución de Problemas

**¿La música no suena?**
- Verifica que el archivo esté en `assets/music/background.mp3`
- Verifica que el nombre sea exactamente `background.mp3` (sin espacios)
- Intenta hacer click en el botón 🎵
- Revisa que el volumen de tu navegador no esté en silencio

**¿El archivo es muy grande?**
- La calidad 128kbps es suficiente
- Puedes usar una versión más corta (2-3 minutos)

**¿Quieres otra canción?**
- Repite el proceso con cualquier otro video de YouTube
- Siempre guarda como `background.mp3`

---

## 💡 Tips Adicionales

### Editar el Audio (Opcional)

Si quieres hacer fade in/fade out o recortar la canción, usa:
- **Audacity** (gratis): https://www.audacityteam.org/
- **Online Audio Cutter**: https://mp3cut.net/

### Múltiples Canciones

Si quieres que cambie de canción:
1. Crea un playlist en `assets/music/`
2. Modifica el JavaScript para alternar canciones

---

## ✨ Resultado Final

Tu novia escuchará "Fly Me To The Moon" mientras:
- ✨ Pétalos caen suavemente
- 💜 Corazones flotan en la pantalla
- 📸 Ve las fotos de ustedes
- 💌 Lee tu mensaje de amor

**¡Una experiencia completamente romántica!**

---

*Canción elegida: Fly Me To The Moon - Frank Sinatra 🎵*
