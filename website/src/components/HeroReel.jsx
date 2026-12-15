import { useSyncExternalStore } from 'react';
import { Player } from '@remotion/player';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { Glyph } from '../lib.jsx';

// The landing hero: a Remotion composition, played in the page. A grid of icons springs in,
// a diagonal wave carries it through the five styles, then it clears and loops.

const ICONS = [
  'rocket', 'heart', 'bell', 'camera', 'gift', 'leaf', 'coffee', 'star', 'home',
  'calendar', 'chat-dots', 'lock', 'sailboat', 'briefcase', 'globe', 'music', 'umbrella', 'bug',
  'palette', 'trophy', 'moon', 'cart', 'key', 'hard-hat', 'piggy-bank', 'headphones', 'feather',
  'package', 'mail', 'folder', 'eye', 'door', 'bone', 'droplet', 'robot', 'checkbox',
];
const STYLES = ['Line', 'Solid', 'Two-tone', 'Colour', 'Tonal'];
const COLS = 9;
const FPS = 30;
const IN = 40; // frames for the grid to spring in
const STEP = 42; // frames each style holds
const OUT_AT = IN + STEP * STYLES.length; // when the grid clears
const DURATION = OUT_AT + 36;
const WIDTH = 1200;
const HEIGHT = 640;

function Reel({ data }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (!data) return null;
  const icons = ICONS.map((n) => data.byName.get(n)).filter(Boolean);
  // The style the wave has reached at this frame, for an icon `delay` frames behind the wave front.
  const styleAt = (delay) => Math.max(0, Math.min(STYLES.length - 1, Math.floor((frame - IN - delay) / STEP) + 1));
  const label = styleAt(0);
  const labelIn = spring({ frame: frame - IN - label * STEP + STEP, fps, config: { damping: 200 } });
  const labelOut = interpolate(frame, [OUT_AT - 6, OUT_AT + 6], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', color: 'var(--ink)' }}>
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${COLS}, 96px)`, gap: 26, marginTop: -40 }}>
        {icons.map((icon, i) => {
          const col = i % COLS;
          const row = Math.floor(i / COLS);
          const delay = (col + row) * 2; // a diagonal wave, top left first
          const pop = spring({ frame: frame - delay, fps, config: { damping: 14, stiffness: 160 } });
          const leave = spring({ frame: frame - OUT_AT - delay, fps, config: { damping: 200 } });
          const s = styleAt(delay);
          // A small bump each time this icon changes style.
          const since = frame - IN - delay - (s - 1) * STEP;
          const bump = s > 0 ? interpolate(since, [0, 5, 14], [1, 1.14, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) : 1;
          const scale = pop * (1 - leave) * bump;
          return (
            <div key={icon.n} style={{ width: 96, height: 96, borderRadius: 26, background: 'var(--bg)', display: 'grid', placeItems: 'center', transform: `scale(${scale})`, opacity: Math.min(1, pop) * (1 - leave) }}>
              <Glyph icon={icon} style={s} size={48} />
            </div>
          );
        })}
      </div>
      <div style={{ position: 'absolute', bottom: 44, padding: '12px 26px', borderRadius: 999, background: 'var(--pill)', color: 'var(--pill-ink)', font: '600 24px/1 Inter, system-ui, sans-serif', opacity: Math.min(1, labelIn) * labelOut, transform: `translateY(${(1 - labelIn) * 14}px)` }}>
        {STYLES[label]}
      </div>
    </AbsoluteFill>
  );
}

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const subscribe = (fn) => {
  const query = matchMedia('(prefers-reduced-motion: reduce)');
  query.addEventListener('change', fn);
  return () => query.removeEventListener('change', fn);
};

export default function HeroReel({ data }) {
  const still = useSyncExternalStore(subscribe, reduced);
  return (
    <div className="reel" role="img" aria-label="Dafyn icons changing through the line, solid, two-tone, colour and tonal styles">
      {/* Made once the icons are here: started before, the player's first play stalls. */}
      {data && <Player
        component={Reel}
        inputProps={{ data }}
        durationInFrames={DURATION}
        fps={FPS}
        compositionWidth={WIDTH}
        compositionHeight={HEIGHT}
        style={{ width: '100%', aspectRatio: `${WIDTH} / ${HEIGHT}` }}
        // With reduced motion: one still frame, in the colour style.
        autoPlay={!still}
        loop
        initialFrame={still ? IN + STEP * 3 + 20 : 0}
        controls={false}
        clickToPlay={false}
        initiallyMuted
        acknowledgeRemotionLicense
      />}
    </div>
  );
}
