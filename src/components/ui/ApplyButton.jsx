import { ArrowRight, Clock } from 'lucide-react';
import Button, { buttonClass } from './Button';
import { site } from '../../config/site';

/**
 * Başvuru butonu. site.applyOpen true ise başvuru formuna giden bağlantı,
 * false ise aynı görünümde ama tıklanamayan bir "Yakında" etiketi gösterir.
 */
export default function ApplyButton({ label, soonLabel, court, arrow = false, variant = 'primary', size = 'md', className = '' }) {
  const iconClass = size === 'lg' ? 'h-5 w-5' : 'h-4 w-4';

  if (!site.applyOpen) {
    return (
      <span className={`${buttonClass({ variant, size, className })} pointer-events-none select-none`} aria-disabled="true">
        <Clock className={iconClass} aria-hidden="true" />
        {soonLabel}
      </span>
    );
  }

  const href = court ? `${site.applyUrl}?court=${court}` : site.applyUrl;
  return (
    <Button href={href} variant={variant} size={size} className={className}>
      {label}
      {arrow && <ArrowRight className={iconClass} aria-hidden="true" />}
    </Button>
  );
}
