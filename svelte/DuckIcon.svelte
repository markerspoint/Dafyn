<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.76 9.85A3.03 3.03 0 1 1 12.11 10.08c1.63 0.7 3.49 0.7 5.36 -0.47l2.33 -1.4a0.47 0.47 0 0 1 0.7 0.42V12.88a5.59 5.59 0 0 1 -5.59 5.59H10.48a5.82 5.82 0 0 1 -5.82 -5.82c0 -1.26 0.79 -2.38 2.1 -2.79z'/><path d='M6.43 6.59H4.66a1.16 1.16 0 0 0 0 2.33h1.77'/><path d='M10.02 13.81c1.4 1.63 4.19 1.63 5.59 0'/><path d='M9.79 7.06v0.01'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.02 13.81c1.4 1.63 4.19 1.63 5.59 0'/><path d='M9.79 7.06v0.01'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.76 9.85A3.03 3.03 0 1 1 12.11 10.08c1.63 0.7 3.49 0.7 5.36 -0.47l2.33 -1.4a0.47 0.47 0 0 1 0.7 0.42V12.88a5.59 5.59 0 0 1 -5.59 5.59H10.48a5.82 5.82 0 0 1 -5.82 -5.82c0 -1.26 0.79 -2.38 2.1 -2.79z'/><path d='M6.53 6.59H4.66a1.16 1.16 0 0 0 0 2.33h1.86z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.76 9.85A3.03 3.03 0 1 1 12.11 10.08c1.63 0.7 3.49 0.7 5.36 -0.47l2.33 -1.4a0.47 0.47 0 0 1 0.7 0.42V12.88a5.59 5.59 0 0 1 -5.59 5.59H10.48a5.82 5.82 0 0 1 -5.82 -5.82c0 -1.26 0.79 -2.38 2.1 -2.79z'/><path d='M6.53 6.59H4.66a1.16 1.16 0 0 0 0 2.33h1.86z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.76 9.85A3.03 3.03 0 1 1 12.11 10.08c1.63 0.7 3.49 0.7 5.36 -0.47l2.33 -1.4a0.47 0.47 0 0 1 0.7 0.42V12.88a5.59 5.59 0 0 1 -5.59 5.59H10.48a5.82 5.82 0 0 1 -5.82 -5.82c0 -1.26 0.79 -2.38 2.1 -2.79z'/><path d='M6.43 6.59H4.66a1.16 1.16 0 0 0 0 2.33h1.77'/><path d='M10.02 13.81c1.4 1.63 4.19 1.63 5.59 0'/><path d='M9.79 7.06v0.01'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
