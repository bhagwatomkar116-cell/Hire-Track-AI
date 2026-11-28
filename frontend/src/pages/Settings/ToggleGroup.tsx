import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

export function ToggleGroup({
  value,
  onValueChange,
  options,
}: {
  value?: string;
  onValueChange?: (value: string) => void;
  options: { label: string; value: string }[];
}) {
  return (
    <div className="flex gap-2" role="group" aria-label="Toggle group">
      {options.map((option) => (
        <motion.button
          key={option.value}
          type="button"
          role="radio"
          aria-checked={value === option.value}
          aria-label={option.label}
          onClick={() => onValueChange?.(option.value)}
          className={cn(
            'inline-flex items-center justify-center rounded-md px-3 py-1.5 text-sm font-medium text-surface-700 hover:bg-surface-100 transition-colors',
            'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2',
            value === option.value && 'bg-primary-100 text-primary-700 border border-primary-300'
          )}
          whileTap={{ scale: 0.98 }}
        >
          {option.label}
        </motion.button>
      ))}
    </div>
  );
}