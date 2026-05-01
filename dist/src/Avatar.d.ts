/**
 * Props del componente Avatar.
 */
export type AvatarProps = {
    name?: string;
    size?: number;
    color?: string;
    className?: string;
};
/**
 * Componente Avatar.
 *
 * Muestra un circulo con las iniciales del usuario.
 * - Maximo 2 letras
 * - Si no hay nombre, muestra "?"
 * - Tamano y color configurables
 */
export default function Avatar({ name, size, color, className, }: AvatarProps): import("react/jsx-runtime").JSX.Element;
