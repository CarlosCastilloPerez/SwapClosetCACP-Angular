import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'es.safareyes.swapcloset',
  appName: 'SwapCloset',
  webDir: 'www',
  // Solo desarrollo: permite que la app instalada en el móvil hable con la API por http://.
  // Para publicar, quita estas dos opciones y usa una API con HTTPS.
  server: {
    cleartext: true,
  },
  android: {
    allowMixedContent: true,
  },
};

export default config;
