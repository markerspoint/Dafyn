<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.42 6.65c-1.84 2.21 -5.17 5.54 -5.17 8.68a5.17 5.17 0 0 0 10.34 0c0 -3.14 -3.33 -6.47 -5.17 -8.68z'/><path d='M16.84 3.5c-1.04 1.25 -2.92 3.13 -2.92 4.91a2.92 2.92 0 0 0 5.85 0c0 -1.77 -1.88 -3.65 -2.92 -4.91z'/><path d='M6.94 14.97a2.47 2.47 0 0 0 2.02 2.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.94 14.97a2.47 2.47 0 0 0 2.02 2.25'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.42 6.65c-1.84 2.21 -5.17 5.54 -5.17 8.68a5.17 5.17 0 0 0 10.34 0c0 -3.14 -3.33 -6.47 -5.17 -8.68z'/><path d='M16.84 3.5c-1.04 1.25 -2.92 3.13 -2.92 4.91a2.92 2.92 0 0 0 5.85 0c0 -1.77 -1.88 -3.65 -2.92 -4.91z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M9.42 6.65c-1.84 2.21 -5.17 5.54 -5.17 8.68a5.17 5.17 0 0 0 10.34 0c0 -3.14 -3.33 -6.47 -5.17 -8.68z'/><path d='M16.84 3.5c-1.04 1.25 -2.92 3.13 -2.92 4.91a2.92 2.92 0 0 0 5.85 0c0 -1.77 -1.88 -3.65 -2.92 -4.91z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.42 6.65c-1.84 2.21 -5.17 5.54 -5.17 8.68a5.17 5.17 0 0 0 10.34 0c0 -3.14 -3.33 -6.47 -5.17 -8.68z'/><path d='M16.84 3.5c-1.04 1.25 -2.92 3.13 -2.92 4.91a2.92 2.92 0 0 0 5.85 0c0 -1.77 -1.88 -3.65 -2.92 -4.91z'/><path d='M6.94 14.97a2.47 2.47 0 0 0 2.02 2.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
