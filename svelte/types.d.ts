import type { SvelteComponent } from 'svelte';
import type { SVGAttributes } from 'svelte/elements';

export type DafynVariant = 'line' | 'solid' | 'duo' | 'color' | 'tonal';

export type DafynIconProps = SVGAttributes<SVGSVGElement> & {
    /** 'line' (default), 'solid', 'duo' (two-tone), 'color' (full colour) or 'tonal' (soft, one colour). */
    variant?: DafynVariant;
    /** Width and height; 24 by default. */
    size?: number | string;
    /** A name read by screen readers; without it the icon is hidden from them. */
    title?: string;
};

export class DafynIcon extends SvelteComponent<DafynIconProps> {}
