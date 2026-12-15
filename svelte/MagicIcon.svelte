<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect transform='rotate(-45 8.47 15.53)' x='2.22' y='13.78' width='12.5' height='3.5' rx='1.75'/><path d='M16.47 3.53c0.35 2.1 1.9 3.65 4 4-2.1 0.35 -3.65 1.9 -4 4-0.35 -2.1 -1.9 -3.65 -4 -4 2.1 -0.35 3.65 -1.9 4 -4z'/><path d='M7.72 4.03v3.5M5.97 5.78H9.47'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect transform='rotate(-45 8.47 15.53)' x='2.22' y='13.78' width='12.5' height='3.5' rx='1.75'/><path d='M16.47 3.53c0.35 2.1 1.9 3.65 4 4-2.1 0.35 -3.65 1.9 -4 4-0.35 -2.1 -1.9 -3.65 -4 -4 2.1 -0.35 3.65 -1.9 4 -4z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.72 4.03v3.5M5.97 5.78H9.47' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect transform='rotate(-45 8.47 15.53)' x='2.22' y='13.78' width='12.5' height='3.5' rx='1.75'/><path d='M16.47 3.53c0.35 2.1 1.9 3.65 4 4-2.1 0.35 -3.65 1.9 -4 4-0.35 -2.1 -1.9 -3.65 -4 -4 2.1 -0.35 3.65 -1.9 4 -4z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect transform='rotate(-45 8.47 15.53)' x='2.22' y='13.78' width='12.5' height='3.5' rx='1.75'/><path d='M16.47 3.53c0.35 2.1 1.9 3.65 4 4-2.1 0.35 -3.65 1.9 -4 4-0.35 -2.1 -1.9 -3.65 -4 -4 2.1 -0.35 3.65 -1.9 4 -4z'/><path d='M7.72 4.03v3.5M5.97 5.78H9.47'/></g>", "color": "<g fill=\"#8b5cf6\" stroke=\"#8b5cf6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect transform='rotate(-45 8.47 15.53)' x='2.22' y='13.78' width='12.5' height='3.5' rx='1.75'/><path d='M16.47 3.53c0.35 2.1 1.9 3.65 4 4-2.1 0.35 -3.65 1.9 -4 4-0.35 -2.1 -1.9 -3.65 -4 -4 2.1 -0.35 3.65 -1.9 4 -4z'/></g><g fill=\"none\" stroke=\"#8b5cf6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.72 4.03v3.5M5.97 5.78H9.47' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
