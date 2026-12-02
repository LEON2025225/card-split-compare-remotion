import React from 'react';
import { Composition } from 'remotion';
import { CardSplitCompare } from './CardSplitCompare';
import {
  DEFAULT_CONFIG,
  VIDEO_DURATION_IN_FRAMES,
  VIDEO_FPS,
  VIDEO_HEIGHT,
  VIDEO_WIDTH,
} from './config';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="CardSplitCompare"
        component={CardSplitCompare}
        durationInFrames={VIDEO_DURATION_IN_FRAMES}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={DEFAULT_CONFIG}
      />
    </>
  );
};
