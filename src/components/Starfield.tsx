import React from 'react';
import { useCurrentFrame } from 'remotion';
import { VIDEO_HEIGHT, VIDEO_WIDTH } from '../config';

interface Star {
  x: number;
  y: number;
  r: number;
  baseOpacity: number;
  vx: number;
  vy: number;
  twinkleSpeed: number;
  phase: number;
}

function createStars(count: number): Star[] {
  const stars: Star[] = [];
  let seed = 41972;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
  for (let i = 0; i < count; i++) {
    stars.push({
      x: rand() * VIDEO_WIDTH,
      y: rand() * (VIDEO_HEIGHT - 36),
      r: 0.9 + rand() * 1.9,
      baseOpacity: 0.18 + rand() * 0.72,
      vx: (rand() - 0.5) * 0.18,
      vy: -0.08 - rand() * 0.22,
      twinkleSpeed: 0.05 + rand() * 0.09,
      phase: rand() * Math.PI * 2,
    });
  }
  return stars;
}

const STARS = createStars(68);

export const Starfield: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <svg
      width={VIDEO_WIDTH}
      height={VIDEO_HEIGHT}
      viewBox={`0 0 ${VIDEO_WIDTH} ${VIDEO_HEIGHT}`}
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
    >
      {STARS.map((s, i) => {
        const cx = ((s.x + frame * s.vx) % VIDEO_WIDTH + VIDEO_WIDTH) % VIDEO_WIDTH;
        const cy =
          ((s.y + frame * s.vy) % (VIDEO_HEIGHT - 36) + (VIDEO_HEIGHT - 36)) %
          (VIDEO_HEIGHT - 36);
        const twinkle = 0.65 + 0.35 * Math.sin(frame * s.twinkleSpeed + s.phase);
        return (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={s.r}
            fill="#EDE9FF"
            opacity={s.baseOpacity * twinkle}
          />
        );
      })}
    </svg>
  );
};
