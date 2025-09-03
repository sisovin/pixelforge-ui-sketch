import { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Card } from '@/components/ui/card';

interface SystemNodeProps {
  title: string;
  icon: ReactNode;
  cacheTypes?: string[];
  variant?: 'default' | 'gateway' | 'database' | 'service';
  className?: string;
  delay?: number;
  children?: ReactNode;
}

const SystemNode = ({ 
  title, 
  icon, 
  cacheTypes = [], 
  variant = 'default',
  className,
  delay = 0,
  children
}: SystemNodeProps) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'gateway':
        return "bg-primary text-primary-foreground border-primary/20";
      case 'database':
        return "bg-destructive/10 border-destructive/20 text-destructive-foreground";
      case 'service':
        return "bg-secondary border-secondary/30";
      default:
        return "bg-card border-border hover:border-primary/30";
    }
  };

  return (
    <Card 
      className={cn(
        "p-4 transition-all duration-300 hover:shadow-medium hover:-translate-y-1 animate-scale-in",
        "group cursor-default min-h-[120px] flex flex-col justify-between",
        getVariantStyles(),
        className
      )}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-center gap-3 mb-3">
        <div className="text-2xl transition-transform duration-300 group-hover:scale-110">
          {icon}
        </div>
        <h3 className="font-semibold text-sm leading-tight">{title}</h3>
      </div>
      
      {cacheTypes.length > 0 && (
        <div className="space-y-1">
          {cacheTypes.map((cacheType, index) => (
            <div
              key={cacheType}
              className="bg-accent/90 text-accent-foreground px-2 py-1 rounded-md text-xs font-medium animate-pulse-soft"
              style={{ animationDelay: `${(delay + index * 100)}ms` }}
            >
              {cacheType}
            </div>
          ))}
        </div>
      )}
      
      {children}
    </Card>
  );
};

export default SystemNode;