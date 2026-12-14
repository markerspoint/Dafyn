import type { SVGProps } from 'react';

export type DafynVariant = 'line' | 'solid' | 'duo';

export type DafynIconProps = Omit<SVGProps<SVGSVGElement>, 'dangerouslySetInnerHTML'> & {
    /** 'line' (default), 'solid' or 'duo' (two-tone). */
    variant?: DafynVariant;
    /** Width and height in pixels; 24 by default. */
    size?: number | string;
    /** A name read by screen readers; without it the icon is hidden from them. */
    title?: string;
};

export type DafynIcon = ((props: DafynIconProps) => JSX.Element) & { displayName: string };
