import React from 'react';
import { FONT_FAMILY } from '../config';

interface ChapterBarProps {
  chapters: string[];
  activeIndex: number;
}

export const ChapterBar: React.FC<ChapterBarProps> = ({
  chapters,
  activeIndex,
}) => {
  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        height: 32,
        display: 'flex',
        flexDirection: 'row',
        fontFamily: FONT_FAMILY,
        overflow: 'hidden',
      }}
    >
      {chapters.map((label, idx) => {
        const isPassedOrActive = idx <= activeIndex;
        const isActive = idx === activeIndex;
        return (
          <div
            key={label}
            style={{
              flex: 1,
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              background: isPassedOrActive
                ? 'rgba(118, 104, 162, 0.72)'
                : 'rgba(108, 108, 114, 0.66)',
              color: isActive ? '#FFFFFF' : 'rgba(222, 222, 232, 0.76)',
              fontSize: 18,
              fontWeight: isActive ? 800 : 700,
              fontStyle: 'italic',
              letterSpacing: '0.03em',
            }}
          >
            {label}
            {idx < chapters.length - 1 && (
              <div
                style={{
                  position: 'absolute',
                  right: 0,
                  top: 6,
                  bottom: 6,
                  width: 3,
                  backgroundColor: 'rgba(240, 240, 248, 0.85)',
                }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
};
