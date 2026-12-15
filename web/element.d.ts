export type DafynVariant = 'line' | 'solid' | 'duo' | 'color' | 'tonal';
export type DafynDrawings = Record<DafynVariant, string>;

export declare function toSvg(
    drawings: DafynDrawings,
    options?: { variant?: DafynVariant; size?: number | string; title?: string; id?: string },
): string;

export declare function register(name: string, drawings: DafynDrawings): void;

export declare class DafynIconElement extends HTMLElement {
    render(): void;
}

declare global {
    interface HTMLElementTagNameMap {
        'dafyn-icon': DafynIconElement;
    }
}
