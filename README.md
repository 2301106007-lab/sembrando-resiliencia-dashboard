# Sembrando Resiliencia A.C. — Plataforma de Inteligencia Institucional

Sistema Integral de Planeación Estratégica, Diagnóstico Territorial, Gobernanza y Resiliencia Institucional (2026–2029) para **Oaxaca y Chiapas, México**, integrando:
- **ABP 1**: 24 entregables corregidos y ampliados de diagnóstico, mapeo de actores y teoría de cambio.
- **ABP 2**: Identidad institucional, matriz de priorización, objetivos estratégicos (OEE 1–4 / OEI 1–2), POA trienal (2026–2029), presupuesto, gobernanza/RACI, sistema MEAL (11 indicadores), gestión de riesgos, Plan de Continuidad Operativa (BCP) y Simulador de Pruebas de Estrés (incluido Escenario Mes 18).

## Desarrollo Local

```bash
npm install
npm run dev
```

Compilación de producción:

```bash
npm run build
```

La aplicación funciona inmediatamente en modo local persistiendo cambios en `localStorage` del navegador, sin requerir servidor externo.

## Despliegue en Cloudflare (Pages / Workers + D1 + R2)

1. Crear base de datos D1 y bucket R2:
   ```bash
   npx wrangler d1 create sembrando_resiliencia_db
   npx wrangler r2 bucket create sembrando-resiliencia-reports
   ```
2. Actualizar `database_id` en `wrangler.jsonc`.
3. Ejecutar migración SQL inicial en D1:
   ```bash
   npx wrangler d1 migrations apply sembrando_resiliencia_db --remote
   ```
4. Configurar secreto de autorización opcional en Worker:
   ```bash
   npx wrangler secret put API_AUTH_TOKEN
   ```
5. Compilar y desplegar:
   ```bash
   npm run build
   npx wrangler deploy
   ```
6. En el frontend, opcionalmente define `VITE_CLOUDFLARE_API_URL` apuntando al Worker desplegado para sincronización remota.
