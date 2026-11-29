import React, { useRef, useState } from 'react';

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  accent?: 'slate' | 'rose' | 'sage' | 'olive' | 'oatmeal';
  onClick?: () => void;
}

const ACCENT_WASH: Record<NonNullable<SpotlightCardProps['accent']>, string> = {
  slate: 'rgba(109, 147, 162, 0.14)',
  rose: 'rgba(196, 155, 146, 0.16)',
  sage: 'rgba(177, 191, 188, 0.18)',
  olive: 'rgba(75, 84, 74, 0.10)',
  oatmeal: 'rgba(211, 190, 178, 0.22)',
};

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  accent = 'slate',
  onClick,
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [coords, setCoords] = useState({ x: 50, y: 50 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setCoords({ x, y });
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onClick={onClick}
      className={`editorial-card ${className}`}
      style={
        {
          '--mx': `${coords.x}%`,
          '--my': `${coords.y}%`,
          '--card-wash': ACCENT_WASH[accent],
        } as React.CSSProperties
      }
    >
      <div className="editorial-card__wash" aria-hidden="true" />
      <div className="editorial-card__content">{children}</div>
    </div>
  );
};
