import { cn } from '@/lib/utils';

interface CacheIndicatorProps {
  number: number;
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  className?: string;
}

const CacheIndicator = ({ number, position, className }: CacheIndicatorProps) => {
  const getPositionStyles = () => {
    switch (position) {
      case 'top-left':
        return 'top-2 left-2';
      case 'top-right':
        return 'top-2 right-2';
      case 'bottom-left':
        return 'bottom-2 left-2';
      case 'bottom-right':
        return 'bottom-2 right-2';
      default:
        return 'top-2 left-2';
    }
  };

  return (
    <div
      className={cn(
        "absolute w-6 h-6 bg-primary text-primary-foreground rounded-full",
        "flex items-center justify-center text-xs font-bold shadow-soft",
        "animate-pulse-soft",
        getPositionStyles(),
        className
      )}
    >
      {number}
    </div>
  );
};

export default CacheIndicator;