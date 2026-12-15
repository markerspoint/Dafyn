<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.88 19.71 8.02 4.29l5.14 15.43M4.68 14.31h6.69'/><path d='M21.12 13.03v6.69'/><path d='M21.12 16.37a3.08 3.08 0 1 1 -6.17 0 3.08 3.08 0 0 1 6.17 0z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 19.18 8.29 4.82l4.79 14.37M5.18 14.15h6.23' fill='none' stroke-width='3'/><path d='M20.5 12.96v6.23' fill='none' stroke-width='3'/><path d='M20.5 16.07a2.87 2.87 0 1 1 -5.75 0 2.87 2.87 0 0 1 5.75 0z' fill='none' stroke-width='3'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M2.88 19.71 8.02 4.29l5.14 15.43M4.68 14.31h6.69' fill='none' stroke-width='3'/><path d='M21.12 13.03v6.69' fill='none' stroke-width='3'/><path d='M21.12 16.37a3.08 3.08 0 1 1 -6.17 0 3.08 3.08 0 0 1 6.17 0z' fill='none' stroke-width='3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.88 19.71 8.02 4.29l5.14 15.43M4.68 14.31h6.69'/><path d='M21.12 13.03v6.69'/><path d='M21.12 16.37a3.08 3.08 0 1 1 -6.17 0 3.08 3.08 0 0 1 6.17 0z'/></g>", "color": "<g fill=\"#8b5cf6\" stroke=\"#8b5cf6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 19.18 8.29 4.82l4.79 14.37M5.18 14.15h6.23' fill='none' stroke-width='3'/><path d='M20.5 12.96v6.23' fill='none' stroke-width='3'/><path d='M20.5 16.07a2.87 2.87 0 1 1 -5.75 0 2.87 2.87 0 0 1 5.75 0z' fill='none' stroke-width='3'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
