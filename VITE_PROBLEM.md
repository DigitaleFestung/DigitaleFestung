# Fehler-Report: Host-Blocking in Astro/Vite (KBM-Projekt)

## 1. Ausgangslage
- **Ziel:** Die Astro-Seite muss über den NetBird-Hostnamen `dev-bdf.netbird.selfhosted` auf Port **8090** erreichbar sein.
- **Framework:** Astro 4.8.0
- **Node.js:** v20.20.0
- **Problem:** Vite blockiert den Zugriff mit der Meldung: 
  `Blocked request. This host ("dev-bdf.netbird.selfhosted") is not allowed.`

## 2. Aktuelle (nicht funktionierende) astro.config.mjs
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
      hmr: {
        host: 'dev-bdf.netbird.selfhosted',
        clientPort: 8090
      }
    }
  }
});
```

## 3. Was wir brauchen
- Eine Konfiguration für `astro.config.mjs`, die Vite dazu zwingt, den Hostnamen `dev-bdf.netbird.selfhosted` zu akzeptieren.
- Der Server muss stabil auf `0.0.0.0:8090` laufen.
- Der Admin-Bereich (`/admin`) muss ebenfalls über diesen Hostnamen erreichbar sein.

## 4. Hinweise
- Versuche mit `vite.server.allowedHosts: ['dev-bdf.netbird.selfhosted']` führten bisher dazu, dass der Server im Hintergrund gar nicht erst startete.
- Vielleicht gibt es eine stabilere Syntax für Astro 4.x oder eine Umgebungsvariable, um die Prüfung zu deaktivieren.
