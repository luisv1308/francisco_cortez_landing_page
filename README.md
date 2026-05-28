# Landing — Francisco Cortez

Landing page profesional para **Francisco Rene Cortez Vaquerano**, abogado penalista, y **Cortez Vaquerano Servicios Legales Y Contables**.

Stack: **Next.js** · **TypeScript** · **Tailwind CSS** · despliegue en **Vercel** (subdominio gratuito, sin comprar dominio).

## Desarrollo local

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Build de producción

```bash
npm run build
npm start
```

## Comparar versión clara / oscura (temporal)

En el header hay un botón **Versión clara** / **Versión oscura** para que el cliente elija el diseño. Cuando decidan, elimina:

- `src/components/ThemeProvider.tsx`
- `src/components/ThemeToggle.tsx`
- Las clases `theme-light:*` en componentes y `@custom-variant theme-light` en `globals.css`
- El `ThemeProvider` del `layout.tsx` y el toggle del `Header.tsx`

## Editar contenido

Todo el texto y los datos de contacto están en:

`src/content/site.ts`

### Activar contacto (WhatsApp, teléfono, correo, dirección)

Edita `site.contact` y pon `enabled: true` con el valor real:

```ts
whatsapp: { value: "50312345678", enabled: true },
phone: { value: "+503 1234-5678", enabled: true },
email: { value: "contacto@ejemplo.com", enabled: true },
address: { value: "Tu dirección completa", enabled: true },
```

### Foto profesional (opcional)

1. Guarda la imagen en `public/francisco.jpg`
2. En `src/components/Hero.tsx`, cambia `const showPhoto = false` a `true`

## Desplegar en Vercel (gratis, sin dominio propio)

1. Sube el proyecto a un repositorio en **GitHub** (público o privado).
2. Entra en [vercel.com](https://vercel.com) e inicia sesión (puedes usar tu cuenta de GitHub).
3. **Add New Project** → importa el repositorio.
4. Vercel detecta **Next.js** automáticamente. Pulsa **Deploy**.
5. Obtendrás una URL como: `https://francisco-cortez.vercel.app`

Cada `git push` a la rama principal vuelve a desplegar el sitio.

### Cambiar el subdominio

En el proyecto de Vercel: **Settings → Domains** y edita el dominio `.vercel.app`.

### Dominio propio (más adelante)

En **Settings → Domains** puedes añadir un dominio que ya hayas comprado. No hace falta cambiar el código.

## Estructura

```
src/
├── app/           # layout, página principal, estilos globales
├── components/    # Header, Hero, About, Services, Trust, Contact, Footer
└── content/
    └── site.ts    # textos y configuración
```

## Licencia

Proyecto privado — Cortez Vaquerano Servicios Legales Y Contables.
