/**
 * Bundled animation clips (video fills exported from Figma, supplied by the
 * designer). Centralized here so the Chinese filenames live in one place and
 * screens import a clean English name.
 */
export const VIDEOS = {
  /** StartRitual — 等待放手机的章鱼 (Figma 40000102:711 / image 13). */
  ritualOctopus: require('@/assets/videos/专注仪式章鱼.mp4'),
  /** Focus — 上方挖贝壳章鱼 (Figma 40000102:588 / image 13, 208×187). */
  focusDigging: require('@/assets/videos/章鱼挖贝壳.mp4'),
  /** ShellLost — 贝壳被海浪冲走 (Figma 40000102:1226, 198×180 masked rect). */
  shellWashedAway: require('@/assets/videos/贝壳冲走.mp4'),
  /** Finish — 从沙滩挖出贝壳 (Figma 40000102:722, 192×176 card rect). */
  finishDigShell: require('@/assets/videos/得到贝壳.mp4'),
} as const;
