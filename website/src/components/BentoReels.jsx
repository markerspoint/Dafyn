import { useSyncExternalStore } from 'react';
import { Player } from '@remotion/player';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { Glyph } from '../lib.jsx';
import { FrameworkLogo } from './ui.jsx';

// Small looping Remotion scenes for the landing's "In the box" cards.

const FPS = 30;
const W = 480;
const H = 180;
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' };
const STYLES = ['Line', 'Solid', 'Two-tone', 'Colour', 'Tonal'];

// One bell rings through the five styles: a swing on each ring, the style changing mid-swing.
const RING = 36;
function Styles({ data }) {
  const frame = useCurrentFrame();
  const style = Math.floor(frame / RING) % STYLES.length;
  const t = frame % RING;
  const swing = interpolate(t, [0, 6, 12, 18, 24, 36], [0, -16, 12, -7, 3, 0], clamp);
  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', gap: 18, color: 'var(--ink)' }}>
      <div style={{ transform: `rotate(${swing}deg)`, transformOrigin: '50% 12%' }}>
        <Glyph icon={data.byName.get('bell')} style={style} size={84} />
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        {STYLES.map((name, i) => (
          <span key={name} style={{ width: i === style ? 22 : 8, height: 8, borderRadius: 8, background: 'var(--ink)', opacity: i === style ? 1 : 0.2 }} />
        ))}
      </div>
    </AbsoluteFill>
  );
}

// Three icons fill in from tonal grey to their colours, one after another, with a bounce.
const DEPTH = ['sailboat', 'briefcase', 'calendar'];
function Depth({ data }) {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const back = interpolate(frame, [durationInFrames - 20, durationInFrames - 4], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 26, color: 'var(--ink)' }}>
      {DEPTH.map((name, i) => {
        const fill = spring({ frame: frame - 12 - i * 14, fps, config: { damping: 11, stiffness: 140 } });
        const on = Math.min(1, fill) * back;
        const icon = data.byName.get(name);
        return (
          <div key={name} style={{ position: 'relative', width: 84, height: 84, display: 'grid', transform: `translateY(${-10 * Math.sin(Math.min(1, fill) * Math.PI) * back}px) scale(${0.9 + 0.1 * fill * back + 0.1 * (1 - back)})` }}>
            <div style={{ opacity: 1 - on }}>
              <Glyph icon={icon} style={4} size={84} />
            </div>
            <div style={{ position: 'absolute', inset: 0, opacity: on }}>
              <Glyph icon={icon} style={3} size={84} />
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
}

// The framework logos bob in a wave while a highlight steps from one to the next.
const FRAMEWORKS = ['react', 'vue', 'svelte', 'angular', 'android'];
const HOP = 24;
function Platforms() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const at = Math.floor(frame / HOP) % FRAMEWORKS.length;
  const hop = spring({ frame: frame % HOP, fps, config: { damping: 14, stiffness: 180 } });
  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 16 }}>
      {FRAMEWORKS.map((id, i) => {
        const bob = Math.sin((frame / fps) * Math.PI * 1.6 - i * 0.9) * 6;
        const lit = i === at ? hop : 0;
        return (
          <div key={id} style={{ width: 64, height: 64, borderRadius: 18, background: 'var(--bg)', display: 'grid', placeItems: 'center', transform: `translateY(${bob - lit * 8}px) scale(${1 + 0.12 * lit})`, boxShadow: `0 ${4 + 10 * lit}px ${12 + 18 * lit}px -12px rgb(0 0 0 / ${0.15 + 0.25 * lit})` }}>
            <FrameworkLogo id={id} size={30} />
          </div>
        );
      })}
    </AbsoluteFill>
  );
}

// A home icon, quiet with aria-hidden, then read aloud by name once it has a title.
const HALF = 60;
function Readers({ data }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const named = frame >= HALF;
  const pop = spring({ frame: frame - HALF - 6, fps, config: { damping: 12, stiffness: 170 } });
  const out = interpolate(frame, [2 * HALF - 10, 2 * HALF - 2], [1, 0], clamp);
  const chip = (text, on) => (
    <code style={{ font: '15px "JetBrains Mono", monospace', padding: '7px 12px', borderRadius: 9, background: on ? 'var(--pill)' : 'var(--bg)', color: on ? 'var(--pill-ink)' : 'var(--ink)' }}>{text}</code>
  );
  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', gap: 16, color: 'var(--ink)' }}>
      <div style={{ position: 'relative' }}>
        <div style={{ opacity: named ? 1 : 0.3 }}>
          <Glyph icon={data.byName.get('home')} style={1} size={64} />
        </div>
        <div style={{ position: 'absolute', left: 58, top: -18, padding: '6px 12px', borderRadius: '14px 14px 14px 4px', background: 'var(--bg)', font: '600 16px Inter, system-ui, sans-serif', whiteSpace: 'nowrap', transform: `scale(${pop * out})`, transformOrigin: '0 100%' }}>
          “Home”
        </div>
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        {chip('aria-hidden', !named)}
        {chip('title="Home"', named)}
      </div>
    </AbsoluteFill>
  );
}

const SCENES = {
  styles: [Styles, RING * STYLES.length],
  depth: [Depth, 110],
  platforms: [Platforms, HOP * FRAMEWORKS.length],
  readers: [Readers, 2 * HALF],
};

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const subscribe = (fn) => {
  const query = matchMedia('(prefers-reduced-motion: reduce)');
  query.addEventListener('change', fn);
  return () => query.removeEventListener('change', fn);
};

export default function BentoReel({ scene, data }) {
  const still = useSyncExternalStore(subscribe, reduced);
  const [component, frames] = SCENES[scene];
  // Made once the icons are here: started before, the player's first play stalls.
  if (!data) return <div className="tile-art" />;
  return (
    <div className="tile-art tile-reel" aria-hidden="true">
      <Player
        component={component}
        inputProps={{ data }}
        durationInFrames={frames}
        fps={FPS}
        compositionWidth={W}
        compositionHeight={H}
        style={{ width: '100%', aspectRatio: `${W} / ${H}` }}
        autoPlay={!still}
        loop
        initialFrame={still ? Math.round(frames * 0.75) : 0}
        controls={false}
        clickToPlay={false}
        initiallyMuted
        acknowledgeRemotionLicense
      />
    </div>
  );
}
