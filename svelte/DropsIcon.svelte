<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.25 6.25c-2.05 2.46 -5.75 6.16 -5.75 9.65a5.75 5.75 0 0 0 11.5 0c0 -3.49 -3.7 -7.19 -5.75 -9.65z'/><path d='M17.5 2.75c-1.16 1.39 -3.25 3.48 -3.25 5.46a3.25 3.25 0 0 0 6.5 0c0 -1.97 -2.09 -4.06 -3.25 -5.46z'/><path d='M6.5 15.5a2.75 2.75 0 0 0 2.25 2.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 15.5a2.75 2.75 0 0 0 2.25 2.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.25 6.25c-2.05 2.46 -5.75 6.16 -5.75 9.65a5.75 5.75 0 0 0 11.5 0c0 -3.49 -3.7 -7.19 -5.75 -9.65z'/><path d='M17.5 2.75c-1.16 1.39 -3.25 3.48 -3.25 5.46a3.25 3.25 0 0 0 6.5 0c0 -1.97 -2.09 -4.06 -3.25 -5.46z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M9.25 6.25c-2.05 2.46 -5.75 6.16 -5.75 9.65a5.75 5.75 0 0 0 11.5 0c0 -3.49 -3.7 -7.19 -5.75 -9.65z'/><path d='M17.5 2.75c-1.16 1.39 -3.25 3.48 -3.25 5.46a3.25 3.25 0 0 0 6.5 0c0 -1.97 -2.09 -4.06 -3.25 -5.46z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.25 6.25c-2.05 2.46 -5.75 6.16 -5.75 9.65a5.75 5.75 0 0 0 11.5 0c0 -3.49 -3.7 -7.19 -5.75 -9.65z'/><path d='M17.5 2.75c-1.16 1.39 -3.25 3.48 -3.25 5.46a3.25 3.25 0 0 0 6.5 0c0 -1.97 -2.09 -4.06 -3.25 -5.46z'/><path d='M6.5 15.5a2.75 2.75 0 0 0 2.25 2.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
