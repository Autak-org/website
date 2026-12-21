import { t, type Localized } from "@/i18n/localized";
import type { Locale } from "@/i18n/config";

export type VideoItem = {
  id: string;
  /** YouTube id, or a path to a self-hosted file. */
  youtube?: string;
  file?: string;
  poster: string;
  title: string;
  /** What the clip shows, as text for people who cannot see it (WCAG 1.2.1). */
  description?: string;
  meta?: string;
};

export type VideoLabels = {
  play: string;
  pause: string;
  watchOnYoutube: string;
};

export function videoLabels(a11y: {
  playVideo: string;
  pauseVideo: string;
  watchOnYoutube: string;
}): VideoLabels {
  return {
    play: a11y.playVideo,
    pause: a11y.pauseVideo,
    watchOnYoutube: a11y.watchOnYoutube,
  };
}

/** How videos are stored in content: captions in both languages. */
export type SourceVideo = {
  id: string;
  youtube?: string;
  file?: string;
  poster: string;
  title: Localized<string>;
  description?: Localized<string>;
  meta?: string;
};

export function localizeVideos(
  videos: readonly SourceVideo[],
  locale: Locale,
): VideoItem[] {
  return videos.map((video) => ({
    ...video,
    title: t(video.title, locale),
    description: video.description && t(video.description, locale),
  }));
}
