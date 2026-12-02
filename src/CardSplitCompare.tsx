import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';
import { CardSplitConfig, DEFAULT_CONFIG, FONT_FAMILY } from './config';
import { ChapterBar } from './components/ChapterBar';
import { Starfield } from './components/Starfield';

export const CardSplitCompare: React.FC<Partial<CardSplitConfig>> = (props) => {
  const cfg: CardSplitConfig = { ...DEFAULT_CONFIG, ...props };
  const frame = useCurrentFrame();

  // Intro brightness/opacity ramp (frames 0..10)
  const intro = interpolate(frame, [0, 10], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Clean exit fade at the end (frames 82..86)
  const outro = interpolate(frame, [82, 86], [1, 0], {
    easing: Easing.in(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Main card split progress (frames 47..59)
  const split = interpolate(frame, [47, 59], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // "两种错误" label pop-in (frames 43..47)
  const labelPop = interpolate(frame, [43, 47], [0, 1], {
    easing: Easing.out(Easing.back(1.4)),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Sub-banner "错误 ≠ 同一种风险" visibility
  const subBannerOpacity = interpolate(intro, [0, 1], [0.35, 1]) * outro;

  // Left card morph geometry (from wide center card -> compact dimmed left card)
  const leftX = interpolate(split, [0, 1], [288, 110]);
  const leftY = interpolate(split, [0, 1], [220, 240]);
  const leftW = interpolate(split, [0, 1], [704, 352]);
  const leftH = interpolate(split, [0, 1], [322, 278]);

  // Left card border & title shift from bright white -> muted cool gray
  const leftTone = Math.round(
    interpolate(split, [0, 1], [interpolate(intro, [0, 1], [150, 246]), 162])
  );
  const leftBorderColor = `rgb(${leftTone}, ${leftTone}, ${Math.min(255, leftTone + 8)})`;
  const leftGlowOpacity = interpolate(split, [0, 0.7], [0.34 * intro, 0], {
    extrapolateRight: 'clamp',
  });

  const leftTitleSize = interpolate(split, [0, 1], [78, 46]);
  const leftTitleTop = interpolate(split, [0, 1], [66, 46]);
  const leftDetailsOpacity = interpolate(split, [0.42, 0.95], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Right card emergence (glides out to the right with electric-purple glow)
  const rightX = interpolate(split, [0, 1], [472, 818]);
  const rightY = 240;
  const rightW = 348;
  const rightH = 278;
  const rightOpacity =
    interpolate(frame, [47, 55], [0, 1], {
      easing: Easing.out(Easing.cubic),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }) * outro;

  // Center "两种错误" label vertical settle
  const centerLabelY = interpolate(split, [0, 1], [492, 488]);
  const centerLabelScale = interpolate(labelPop, [0, 1], [0.84, 1]);
  const centerLabelOpacity = Math.min(1, labelPop) * outro;

  // Active subtitle
  const activeSub = cfg.showSubtitles
    ? cfg.subtitles.find((s) => frame >= s.startFrame && frame <= s.endFrame)
    : undefined;

  return (
    <AbsoluteFill
      style={{
        background:
          'linear-gradient(180deg, #000000 0%, #030307 62%, #17161C 100%)',
        fontFamily: FONT_FAMILY,
        overflow: 'hidden',
      }}
    >
      {/* Floating dark-space starfield */}
      <Starfield />

      {/* Persistent Top Header Pill: 风险价差 / RISK GAP */}
      <div
        style={{
          position: 'absolute',
          top: 24,
          left: 0,
          right: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            minWidth: 218,
            height: 50,
            padding: '0 40px',
            borderRadius: 999,
            background: 'linear-gradient(180deg, #6A40FF 0%, #592EF2 100%)',
            border: '2px solid #EAE6FF',
            boxShadow: '0 0 24px rgba(102, 58, 255, 0.45)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#FFFFFF',
            fontSize: 32,
            fontWeight: 800,
            letterSpacing: '0.04em',
          }}
        >
          {cfg.headerBadge}
        </div>
        <div
          style={{
            marginTop: 4,
            color: '#6D4DFF',
            fontSize: 22,
            fontWeight: 700,
            fontStyle: 'italic',
            letterSpacing: '0.04em',
            lineHeight: 1.1,
          }}
        >
          {cfg.headerSub}
        </div>
      </div>

      {/* Sub-header Pill: 错误 ≠ 同一种风险 */}
      <div
        style={{
          position: 'absolute',
          top: 112,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          opacity: subBannerOpacity,
        }}
      >
        <div
          style={{
            width: 404,
            height: 50,
            borderRadius: 999,
            background:
              intro > 0.35
                ? 'linear-gradient(180deg, #683EFF 0%, #582EF0 100%)'
                : 'rgba(54, 38, 128, 0.72)',
            border: '2px solid #E4E0FF',
            boxShadow:
              intro > 0.35
                ? '0 0 26px rgba(104, 62, 255, 0.48)'
                : 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#FFFFFF',
            fontSize: 26,
            fontWeight: 800,
            letterSpacing: '0.05em',
          }}
        >
          {cfg.subBanner}
        </div>
      </div>

      {/* Right Split Card (rendered behind/emerging from center -> right with purple aura) */}
      {frame >= 46 && (
        <div
          style={{
            position: 'absolute',
            left: rightX,
            top: rightY,
            width: rightW,
            height: rightH,
            borderRadius: 22,
            backgroundColor: '#020206',
            border: '2.5px solid #A790FF',
            boxShadow:
              '0 0 46px rgba(114, 64, 255, 0.66), 0 0 18px rgba(138, 92, 255, 0.48), inset 0 0 16px rgba(114, 64, 255, 0.16)',
            opacity: rightOpacity,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 30,
            boxSizing: 'border-box',
          }}
        >
          <div
            style={{
              color: '#FFFFFF',
              fontSize: 54,
              fontWeight: 900,
              letterSpacing: '0.03em',
              lineHeight: 1.1,
              textShadow:
                '3px 4px 0 #5E3AFF, 0 0 18px rgba(108, 70, 255, 0.58)',
              whiteSpace: 'nowrap',
            }}
          >
            {cfg.rightCard.mainTitle}
          </div>
          <div
            style={{
              color: '#E85A46',
              fontSize: 23,
              fontWeight: 700,
              letterSpacing: '0.04em',
              whiteSpace: 'nowrap',
            }}
          >
            {cfg.rightCard.englishSub}
          </div>
        </div>
      )}

      {/* Main Hero Card -> Morphs into Dimmed Left Classification Card */}
      <div
        style={{
          position: 'absolute',
          left: leftX,
          top: leftY,
          width: leftW,
          height: leftH,
          borderRadius: 22,
          backgroundColor: '#030307',
          border: `2.5px solid ${leftBorderColor}`,
          boxShadow:
            leftGlowOpacity > 0.01
              ? `0 0 38px rgba(105, 62, 255, ${leftGlowOpacity})`
              : 'none',
          opacity: outro,
          boxSizing: 'border-box',
          overflow: 'hidden',
        }}
      >
        {/* Top / Initial Title: 错误 */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: leftTitleTop,
            textAlign: 'center',
            color: leftBorderColor,
            fontSize: leftTitleSize,
            fontWeight: 900,
            letterSpacing: '0.04em',
            lineHeight: 1.1,
            whiteSpace: 'nowrap',
          }}
        >
          {split > 0.5 ? cfg.leftCard.topTitle : cfg.initialTitle}
        </div>

        {/* Left Card Split Details: 多 · 可撤回 / LOW REVERSAL COST */}
        {leftDetailsOpacity > 0.01 && (
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: 128,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 20,
              opacity: leftDetailsOpacity,
            }}
          >
            <div
              style={{
                color: '#A4A4AE',
                fontSize: 44,
                fontWeight: 900,
                letterSpacing: '0.03em',
                lineHeight: 1.15,
                whiteSpace: 'nowrap',
              }}
            >
              {cfg.leftCard.mainTitle}
            </div>
            <div
              style={{
                color: '#9A9AA4',
                fontSize: 21,
                fontWeight: 700,
                letterSpacing: '0.03em',
                whiteSpace: 'nowrap',
              }}
            >
              {cfg.leftCard.englishSub}
            </div>
          </div>
        )}
      </div>

      {/* Center Accent Label: 两种错误 */}
      {frame >= 43 && (
        <div
          style={{
            position: 'absolute',
            top: centerLabelY,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            opacity: centerLabelOpacity,
            transform: `scale(${centerLabelScale})`,
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              color: '#FFFFFF',
              fontSize: 56,
              fontWeight: 900,
              letterSpacing: '0.04em',
              textShadow:
                '3px 4px 0 #5E3AFF, 0 0 20px rgba(108, 70, 255, 0.68)',
              whiteSpace: 'nowrap',
            }}
          >
            {cfg.centerLabel}
          </div>
        </div>
      )}

      {/* Optional Bold Outlined Subtitle */}
      {activeSub && (
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 36,
            display: 'flex',
            justifyContent: 'center',
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              color: '#FFFFFF',
              fontSize: 38,
              fontWeight: 900,
              letterSpacing: '0.02em',
              WebkitTextStroke: '7px #000000',
              paintOrder: 'stroke fill',
              textShadow: '0 3px 10px rgba(0, 0, 0, 0.9)',
              whiteSpace: 'nowrap',
            }}
          >
            {activeSub.text}
          </div>
        </div>
      )}

      {/* Bottom 6-Segment Chapter Progress Bar */}
      <ChapterBar
        chapters={cfg.chapters}
        activeIndex={cfg.activeChapterIndex}
      />
    </AbsoluteFill>
  );
};
