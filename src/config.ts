export interface CardSplitConfig {
  headerBadge: string;
  headerSub: string;
  subBanner: string;
  initialTitle: string;
  leftCard: {
    topTitle: string;
    mainTitle: string;
    englishSub: string;
  };
  rightCard: {
    mainTitle: string;
    englishSub: string;
  };
  centerLabel: string;
  chapters: string[];
  activeChapterIndex: number;
  showSubtitles: boolean;
  subtitles: Array<{
    startFrame: number;
    endFrame: number;
    text: string;
  }>;
}

export const VIDEO_WIDTH = 1280;
export const VIDEO_HEIGHT = 720;
export const VIDEO_FPS = 30;
export const VIDEO_DURATION_IN_FRAMES = 87; // 2.90s

export const FONT_FAMILY =
  '"Microsoft YaHei", "Noto Sans SC", "PingFang SC", "SimHei", sans-serif';

export const DEFAULT_CONFIG: CardSplitConfig = {
  headerBadge: '风险价差',
  headerSub: 'RISK GAP',
  subBanner: '错误 ≠ 同一种风险',
  initialTitle: '错误',
  leftCard: {
    topTitle: '错误',
    mainTitle: '多 · 可撤回',
    englishSub: 'LOW REVERSAL COST',
  },
  rightCard: {
    mainTitle: '少 · 高代价',
    englishSub: 'HIGH CONSEQUENCE',
  },
  centerLabel: '两种错误',
  chapters: ['验收瓶颈', '注意力', '风险价差', '分层审核', '提醒噪音', '把时间还人'],
  activeChapterIndex: 2,
  showSubtitles: true,
  subtitles: [
    { startFrame: 0, endFrame: 39, text: '它真正说明的是，' },
    { startFrame: 43, endFrame: 78, text: '错误也分两种。' },
  ],
};
