import type { Language } from '@/components/ThemeProvider';
import { getTrackName } from '@/lib/localization';
import type { ExhibitionTrack } from '@/lib/types';

export function TrackTag({
  track,
  language,
}: {
  track: ExhibitionTrack | undefined;
  language: Language;
}) {
  if (!track) return null;

  return (
    <span
      className={`track-tag track-tag--${track}`}
      lang={language}
      dir={language === 'ar' ? 'rtl' : 'ltr'}
    >
      <span className="track-tag-label">
        {getTrackName(track, language)}
      </span>
    </span>
  );
}
