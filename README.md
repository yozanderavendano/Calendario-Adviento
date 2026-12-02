# Calendario de Adviento Romántico (Astro + Supabase + PWA)

Aplicación web instalable (PWA) para crear calendarios de adviento personalizados del 1 al 24 de diciembre con dos modos:
- **Modo Editor (`/editar/[id]`):** Protegido con PIN, autoguardado en la nube en Supabase y vista previa de cada día.
- **Modo Solo Lectura (`/c/[id]`):** Puerta romántica de entrada, tablero tipo bento/collage del 1 al 24, desbloqueo diario a las 00:00 (hora local) y aviso dentro de la app cuando la carta del día ya está disponible.

## Pasos rápidos
1. Ejecuta `npm install`
2. Crea un proyecto gratuito en Supabase y corre el archivo `supabase-schema.sql` en su SQL Editor.
3. Copia `.env.example` a `.env` y coloca tus credenciales de Supabase.
4. Ejecuta `npm run dev` para probar en local.
