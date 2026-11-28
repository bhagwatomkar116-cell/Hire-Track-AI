import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

export function Switch({
  checked = false,
  onCheckedChange,
  disabled = false,
}: {
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
}) {
  return (
    <motion.button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      className={cn(
        'relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2',
        checked && !disabled && 'bg-primary-600',
        disabled && 'bg-surface-200 cursor-not-allowed'
      )}
      onClick={() => !disabled && onCheckedChange?.(!checked)}
    >
      <motion.span
        className={cn(
          'pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out',
          checked && !disabled ? 'translate-x-5' : 'translate-x-0'
        )}
        animate={{ x: checked ? 16 : 0 }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      />
    </motion.button>
  );
}