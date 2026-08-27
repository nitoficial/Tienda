# Mi Negocio — app de gestión empresarial

Proyecto listo para publicar como aplicación web instalable (PWA): funciona en el navegador, pero además se puede "instalar" en el celular o el computador con su propio ícono, pantalla completa y sin la barra del navegador — se siente como una app real.

## ⚠️ Importante sobre los datos

Esta versión guarda los datos en el navegador de cada dispositivo (`localStorage`). Es perfecta para probar la app o usarla en un solo dispositivo, **pero los datos no se sincronizan entre celular y computador**, y se pierden si alguien borra los datos del navegador. Para un negocio real con varios usuarios o dispositivos, el siguiente paso es conectarla a un backend (ver `backend-produccion.md` que te compartí antes).

---

## Opción A — Publicarla gratis en minutos (recomendado)

No necesitas instalar nada en tu computador.

1. Sube esta carpeta a un repositorio de GitHub (puedes arrastrar los archivos directamente en github.com → "Add file" → "Upload files").
2. Entra a **vercel.com** (o **netlify.com**), crea una cuenta gratuita, y elige "Importar proyecto desde GitHub".
3. Selecciona el repositorio. La plataforma detecta automáticamente que es un proyecto Vite — no necesitas configurar nada.
4. Presiona "Deploy". En un par de minutos te da una URL como `mi-negocio.vercel.app`.
5. Abre esa URL desde el celular → en Chrome/Safari aparece la opción **"Agregar a pantalla de inicio" / "Instalar app"**. Desde el computador, en Chrome aparece un ícono de instalación en la barra de direcciones.

Listo: cualquiera con esa URL puede instalar la app en su dispositivo. Puedes compartir el enlace por WhatsApp, y cada persona la instala con un toque.

## Opción B — Correrla en tu computador primero

```bash
npm install
npm run dev
```

Abre la URL que te muestra la terminal (normalmente `http://localhost:5173`). Ahí ves la app funcionando de verdad, no el código.

Para generar la versión final optimizada:

```bash
npm run build
```

Esto crea una carpeta `dist/` con la app lista — puedes subir esa carpeta a cualquier hosting estático (Vercel, Netlify, Cloudflare Pages, o incluso un hosting compartido normal).

## Opción C — Empaquetarla como app nativa para tiendas de aplicaciones

Si más adelante quieres que esté en Google Play o App Store (no solo instalable desde el navegador), esta misma base se envuelve con **Capacitor** sin reescribir nada:

```bash
npm install @capacitor/core @capacitor/cli
npx cap init "Mi Negocio" "com.tuempresa.minegocio"
npm run build
npx cap add android
npx cap add ios
npx cap open android   # abre Android Studio para generar el .apk / publicar en Play Store
```

Esto sí requiere Android Studio (gratis) o una Mac con Xcode para iOS, y una cuenta de desarrollador de cada tienda (pago único de Google, anual de Apple).

---

## Estructura del proyecto

```
negocio-app/
  src/
    App.jsx        ← toda la lógica y pantallas de la aplicación
    main.jsx        ← punto de entrada de React
    index.css        ← estilos (Tailwind)
  public/
    icon-192.png, icon-512.png   ← ícono de la app
  index.html
  package.json
  vite.config.js     ← incluye la configuración de PWA instalable
```
