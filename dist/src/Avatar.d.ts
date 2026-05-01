/**
 * Props del componente `Avatar`.
 */
export type AvatarProps = {
    /**
     * Texto para calcular iniciales (maximo 2). Ej: "Ada Lovelace" -> "AL".
     * @default ""
     */
    name?: string;
    /**
     * Tamano en pixeles del avatar (ancho y alto).
     * @default 36
     */
    size?: number;
    /**
     * Color de fondo (cualquier valor CSS valido: hex, rgb, hsl, etc).
     * @default "#2563EB"
     */
    color?: string;
    /**
     * Clases extra para el contenedor.
     * @default ""
     */
    className?: string;
};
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
export default function Avatar({ name, size, color, className }: AvatarProps): import("react/jsx-runtime").JSX.Element;
