import { useRef, useState } from 'react';

interface MagneticButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  href?: string;
  onClick?: () => void;
  reducedMotion?: boolean;
}

export function MagneticButton({
  children,
  variant = 'primary',
  href,
  onClick,
  reducedMotion = false,
}: MagneticButtonProps) {
  const buttonRef = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion || !buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    const maxPull = 7;
    setOffset({
      x: Math.max(-maxPull, Math.min(maxPull, relX * 0.14)),
      y: Math.max(-maxPull, Math.min(maxPull, relY * 0.14)),
    });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const classes = `mag-btn ${variant === 'primary' ? 'mag-btn--primary' : 'mag-btn--secondary'}`;
  const style: React.CSSProperties = {
    transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
  };

  const innerContent = (
    <>
      <span aria-hidden="true" className="mag-btn__sheen" />
      <span className="mag-btn__content">
        <span className="mag-btn__dot" />
        <span>{children}</span>
      </span>
    </>
  );

  if (href) {
    return (
      <a
        ref={buttonRef}
        href={href}
        onClick={onClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={style}
        className={classes}
      >
        {innerContent}
      </a>
    );
  }

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={style}
      className={classes}
    >
      {innerContent}
    </button>
  );
}
