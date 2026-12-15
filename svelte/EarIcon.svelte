<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.95 9.56a6.05 6.05 0 0 1 12.11 0c0 2.56 -1.16 3.96 -2.56 4.89-1.16 0.79 -1.63 1.63 -1.63 3.03a3.03 3.03 0 0 1 -6.05 0c0 -2.1 -1.86 -3.49 -1.86 -7.92z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M9.21 9.56a2.79 2.79 0 0 1 5.59 0c0 1.4 -1.16 1.86 -1.86 2.56'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M5.95 9.56a6.05 6.05 0 0 1 12.11 0c0 2.56 -1.16 3.96 -2.56 4.89-1.16 0.79 -1.63 1.63 -1.63 3.03a3.03 3.03 0 0 1 -6.05 0c0 -2.1 -1.86 -3.49 -1.86 -7.92z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.21 9.56a2.79 2.79 0 0 1 5.59 0c0 1.4 -1.16 1.86 -1.86 2.56' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.95 9.56a6.05 6.05 0 0 1 12.11 0c0 2.56 -1.16 3.96 -2.56 4.89-1.16 0.79 -1.63 1.63 -1.63 3.03a3.03 3.03 0 0 1 -6.05 0c0 -2.1 -1.86 -3.49 -1.86 -7.92z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.95 9.56a6.05 6.05 0 0 1 12.11 0c0 2.56 -1.16 3.96 -2.56 4.89-1.16 0.79 -1.63 1.63 -1.63 3.03a3.03 3.03 0 0 1 -6.05 0c0 -2.1 -1.86 -3.49 -1.86 -7.92z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.95 9.56a6.05 6.05 0 0 1 12.11 0c0 2.56 -1.16 3.96 -2.56 4.89-1.16 0.79 -1.63 1.63 -1.63 3.03a3.03 3.03 0 0 1 -6.05 0c0 -2.1 -1.86 -3.49 -1.86 -7.92z'/><path d='M9.21 9.56a2.79 2.79 0 0 1 5.59 0c0 1.4 -1.16 1.86 -1.86 2.56'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
