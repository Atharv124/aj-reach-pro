import { useEffect, useRef, useState, type ComponentProps, type CSSProperties } from 'react';
import { cn } from '@/lib/utils';

interface HexagonBackgroundProps extends ComponentProps<'div'> {
  hexagonSize?: number;
  hexagonMargin?: number;
  hexagonProps?: ComponentProps<'div'>;
}

export const HexagonBackground = ({
  hexagonSize = 75,
  hexagonMargin = 3,
  hexagonProps,
  className,
  children,
  style,
  ...props
}: HexagonBackgroundProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const update = () => {
      const r = el.getBoundingClientRect();
      setSize({ w: r.width, h: r.height });
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Hexagon math (pointy-top)
  const hexHeight = hexagonSize;
  const hexWidth = (hexHeight * Math.sqrt(3)) / 2;
  const colWidth = hexWidth + hexagonMargin;
  const rowHeight = hexHeight * 0.75 + hexagonMargin;

  const cols = Math.ceil(size.w / colWidth) + 2;
  const rows = Math.ceil(size.h / rowHeight) + 2;

  const hexClipPath = 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)';

  return (
    <div
      ref={containerRef}
      className={cn('relative size-full overflow-hidden bg-background', className)}
      style={style}
      {...props}
    >
      <div className="absolute inset-0">
        {Array.from({ length: rows }).map((_, row) => (
          <div
            key={row}
            className="flex"
            style={{
              height: rowHeight,
              marginLeft: row % 2 === 1 ? colWidth / 2 : 0,
              marginTop: row === 0 ? -hexHeight / 2 : -hexHeight / 4,
            }}
          >
            {Array.from({ length: cols }).map((_, col) => {
              const { className: hxCls, style: hxStyle, ...hxRest } = hexagonProps ?? {};
              return (
                <div
                  key={col}
                  className={cn('hexagon-cell', hxCls)}
                  style={
                    {
                      width: hexWidth,
                      height: hexHeight,
                      marginRight: hexagonMargin,
                      clipPath: hexClipPath,
                      WebkitClipPath: hexClipPath,
                      background: 'hsl(var(--muted) / 0.35)',
                      transition: 'background 600ms ease, transform 600ms ease',
                      ...(hxStyle as CSSProperties),
                    } as CSSProperties
                  }
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'hsl(var(--primary) / 0.55)';
                    e.currentTarget.style.transition = 'background 0ms';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'hsl(var(--muted) / 0.35)';
                    e.currentTarget.style.transition = 'background 1200ms ease';
                  }}
                  {...hxRest}
                />
              );
            })}
          </div>
        ))}
      </div>
      <div className="relative z-10 size-full">{children}</div>
    </div>
  );
};

export default HexagonBackground;
