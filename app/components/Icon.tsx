import { IC, type IconName } from '@/lib/icons';

export function Icon({ name, size = 16, sw = 2, className }: { name: IconName; size?: number; sw?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className ? `shrink-0 ${className}` : 'shrink-0'}
    >
      <path d={IC[name]} />
    </svg>
  );
}
