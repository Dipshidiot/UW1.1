import React, { useEffect, useState } from 'react';
import styles from './PointsCelebration.module.css';

interface PointsCelebrationProps {
  points: number;
  visible: boolean;
  onComplete?: () => void;
}

export function PointsCelebration({ points, visible, onComplete }: PointsCelebrationProps): React.JSX.Element | null {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number }>>([]);

  useEffect(() => {
    if (!visible || points === 0) return;

    const newParticles = Array.from({ length: 12 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100 - 50,
      y: Math.random() * 100 - 50,
    }));
    setParticles(newParticles);

    const timer = setTimeout(() => {
      setParticles([]);
      onComplete?.();
    }, 1500);

    return () => clearTimeout(timer);
  }, [visible, points, onComplete]);

  if (!visible || points === 0) return null;

  return (
    <div className={styles.container}>
      <div className={styles.mainText}>+{points} 🎉</div>
      {particles.map((particle) => (
        <div
          key={particle.id}
          className={styles.particle}
          style={{
            left: `calc(50% + ${particle.x}px)`,
            top: `calc(50% + ${particle.y}px)`,
            '--delay': `${particle.id * 50}ms`,
          } as React.CSSProperties}
        >
          ✨
        </div>
      ))}
    </div>
  );
}
