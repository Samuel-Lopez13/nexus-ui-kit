/**
 * Props del componente `Avatar`.
 */
export type AvatarProps = {
  /**
   * Texto para calcular iniciales (maximo 2). Ej: "Ada Lovelace" -> "AL".
   * @default ""
   */
  name?: string

  /**
   * Tamano en pixeles del avatar (ancho y alto).
   * @default 36
   */
  size?: number

  /**
   * Color de fondo (cualquier valor CSS valido: hex, rgb, hsl, etc).
   * @default "#2563EB"
   */
  color?: string

  /**
   * Clases extra para el contenedor.
   * @default ""
   */
  className?: string
}

/**
 * `Avatar` muestra un circulo con las iniciales del usuario.
 *
 * Reglas:
 * - Maximo 2 letras.
 * - Si `name` viene vacio, muestra `"?"`.
 *
 * @example
 * ```tsx
 * import { Avatar } from "nexus-ui-kit"
 *
 * export function Example() {
 *   return <Avatar name="Ada Lovelace" size={40} color="#0EA5E9" />
 * }
 * ```
 */
export default function Avatar({name = '', size = 36, color, className = ''}: AvatarProps) {
    const initials = name.split(' ').filter(Boolean).map(w => w[0]).join('').slice(0, 2).toUpperCase();
    const twoLetters = initials.length > 1

    return (
        <div
            role="img"
            aria-label={name || 'Avatar'}
            className={`flex items-center justify-center rounded-full text-white font-bold shrink-0 ${className}`}
            style={{width: size, height: size, backgroundColor: color ?? '#2563EB', fontSize: twoLetters ? size * 0.38 : size * 0.5, letterSpacing: twoLetters ? '-0.05em' : '0'}}
        >
            {initials || '?'}
        </div>
    );
}

