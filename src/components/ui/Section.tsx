import * as React from 'react';
import { cn } from '@/lib/utils';

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
    background?: 'default' | 'muted' | 'none';
}

const Section = React.forwardRef<HTMLElement, SectionProps>(
    ({ className, background = 'default', children, ...props }, ref) => {
        const backgrounds = {
            default: 'bg-background',
            muted: 'bg-secondary/20',
            none: '',
        };

        return (
            <section
                ref={ref}
                className={cn(
                    'relative w-full py-16 md:py-24',
                    backgrounds[background],
                    className
                )}
                {...props}
            >
                <div className="container mx-auto px-4 md:px-6 max-w-7xl">
                    {children}
                </div>
            </section>
        );
    }
);
Section.displayName = 'Section';

export { Section };
