import type { DefineComponent } from 'vue';

export type DafynVariant = 'line' | 'solid' | 'duo';

export type DafynIconProps = {
    /** 'line' (default), 'solid' or 'duo' (two-tone). */
    variant?: DafynVariant;
    /** Width and height; 24 by default. */
    size?: number | string;
    /** A name read by screen readers; without it the icon is hidden from them. */
    title?: string;
};

export type DafynIcon = DefineComponent<DafynIconProps>;
