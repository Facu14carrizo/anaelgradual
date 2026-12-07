# Buenos Deseos futuros para Anael ♥

Aplicación web mobile-first pensada para la fiesta de graduación de **Anael**. Los invitados escanean un código QR desde sus celulares, dejan su felicitación y buenos deseos, y todo se guarda en la nube con **Supabase** para que después puedas leerlo y exportarlo en un PDF decorado.

## Rutas de la aplicación

- `/` — Pantalla principal y formulario rápido para invitados.
- `/admin` — Panel de administración para ver todos los mensajes, buscar y exportar en PDF.
- `/cartel` — Cartel imprimible listo para poner en la fiesta (con QR automático o espacio vacío).

## Configuración de Supabase (paso a paso)

1. Creá un proyecto gratuito en [supabase.com](https://supabase.com).
2. En el menú izquierdo, entrá a **SQL Editor**, pegá el contenido de [`supabase-schema.sql`](./supabase-schema.sql) y hacé clic en **Run**.
3. Andá a **Project Settings → API** y copiá:
   - **Project URL** (`VITE_SUPABASE_URL`)
   - **anon / public key** (`VITE_SUPABASE_ANON_KEY`)
4. Copiá `.env.example` a `.env` en la raíz del proyecto y completá tus datos:

```env
VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
VITE_SUPABASE_ANON_KEY=tu-anon-key-publica
VITE_ADMIN_PIN=
```

> Si completás `VITE_ADMIN_PIN` (por ejemplo `2026`), la ruta `/admin` pedirá esa clave antes de mostrar los mensajes. Si lo dejás vacío, entra directo.

## Ejecutar en local

```bash
npm install
npm run dev
```

## Publicar gratis (Vercel o Netlify)

1. Subí esta carpeta a GitHub o importala directo en Vercel / Netlify.
2. Agregá las mismas variables de entorno (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` y opcionalmente `VITE_ADMIN_PIN`).
3. Una vez publicada, entrá a `tu-dominio.com/cartel`, verificá que el QR apunte a tu URL y hacé clic en **Imprimir / Guardar PDF**.
