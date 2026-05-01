# nexus-ui-kit

UI Kit para React (TypeScript) empaquetado como libreria con Vite.

Por ahora incluye:
- `Avatar`

## Requisitos

- Node.js + npm
- React 18 (es `peerDependency`, el consumidor debe tenerlo instalado)

## Instalar (consumir) el paquete

Si lo estas probando localmente, puedes instalar el `.tgz` generado por `npm pack`:

```bash
npm i /ruta/a/nexus-ui-kit-0.0.1.tgz
```

Uso:

```tsx
import { Avatar } from 'nexus-ui-kit'

export function Example() {
  return <Avatar name="Ada Lovelace" />
}
```

## Build (compilar) el UI kit

Genera `dist/` (JS + types):

```bash
npm run build
```

En Windows, si tu PowerShell bloquea `npm` por Execution Policy, usa:

```bash
npm.cmd run build
```

## Agregar otro componente (pasos)

1. Crea el componente en `src/`

Ejemplo: `src/Button.tsx`

2. Exportalo desde `src/index.ts`

Ejemplo:

```ts
export { default as Avatar } from './Avatar'
export { default as Button } from './Button'
```

3. Compila

```bash
npm.cmd run build
```

4. Verifica los artifacts

- `dist/index.js` (ESM)
- `dist/index.umd.js` (UMD)
- `dist/index.d.ts` (types)

5. (Opcional) Empacar para instalar en otro proyecto

```bash
npm pack
```

Eso genera un archivo como `nexus-ui-kit-0.0.1.tgz`. En el proyecto consumidor:

```bash
npm i /ruta/al/nexus-ui-kit-0.0.1.tgz
```

6. (Opcional) Publicar a npm

1) Incrementa `version` en `package.json` (ej. `0.0.2`).

2) Compila:

```bash
npm.cmd run build
```

3) Publica:

```bash
npm publish
```

## Notas

- `react` y `react-dom` son `peerDependencies`: no van dentro del bundle; el proyecto consumidor los provee.
- El paquete se publica como ESM (sin `require`/CJS) para compatibilidad con bundlers modernos (Next/Turbopack).
- Los nombres de salida del build estan alineados con `package.json`:
  - `main`/`module`: `dist/index.js`
  - `types`: `dist/index.d.ts`
