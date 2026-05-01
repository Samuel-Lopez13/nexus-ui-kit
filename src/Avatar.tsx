/**
 * Props del componente Avatar.
 */
type AvatarProps = {
    name?: string;
    size?: number;
    color?: string;
    className?: string;
};

/**
 * Componente Avatar
 *
 * Muestra un círculo con las iniciales del usuario.
 * - Máximo 2 letras
 * - Si no hay nombre, muestra "?"
 * - Tamaño y color configurables
 */
export default function Avatar({name = '', size = 36, color, className = ''}: AvatarProps) {
    const initials = name.split(' ').filter(Boolean).map(w => w[0]).join('').slice(0, 2).toUpperCase();

    return (
        <div
            role="img"
            aria-label={name || 'Avatar'}
            className={`flex items-center justify-center rounded-full text-white font-bold shrink-0 ${className}`}
            style={{width: size, height: size, backgroundColor: color ?? '#2563EB',   fontSize: initials.length > 1 ? size * 0.38 : size * 0.5, letterSpacing: initials.length > 1 ? '-0.05em' : '0'}}
        >
            {initials || '?'}
        </div>
    );
}

