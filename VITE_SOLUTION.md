# Lösung: Host-Blocking in Astro/Vite

## Ursache
Vite 5.x (in Astro 4.x) hat eine neue Sicherheitsfunktion, die Requests von nicht explizit erlaubten Hostnamen blockiert.

## Fix: `allowedHosts` in `astro.config.mjs` ergänzen

```javascript
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  integrations: [tailwind()],
  server: {
    host: true,
    port: 8090,
  },
  vite: {
    server: {
      strictPort: true,
      allowedHosts: ['dev-bdf.netbird.selfhosted'],  // <-- diese Zeile ergänzen
      hmr: {
        host: 'dev-bdf.netbird.selfhosted',
        clientPort: 8090
      }
    },
    ssr: {
      external: ['node:buffer']
    }
  }
});
```

## Warum hat `allowedHosts` vorher den Start verhindert?
Wahrscheinlich war der Wert kein Array. Es muss zwingend ein Array sein:
- Richtig: `allowedHosts: ['dev-bdf.netbird.selfhosted']`
- Falsch: `allowedHosts: 'dev-bdf.netbird.selfhosted'`

## Alternative (zum schnellen Testen)
`allowedHosts: true` deaktiviert den Check komplett. Auf einem privaten NetBird-Netz ist das unbedenklich.
