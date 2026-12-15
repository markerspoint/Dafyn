<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.62 3.74a1.86 1.86 0 0 1 1.86 -1.86h2.33a1.86 1.86 0 0 1 1.86 1.86v8.85h-6.06z' transform='rotate(45 11.65 12.12)'/><path d='M9.32 14.68h4.66v1.4l-1.16 1.86-2.56 1.16v-1.63l-0.93 -1.4z' transform='rotate(45 11.65 12.12)'/><path d='M3.73 20.5h6.52'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.86 13.61h5.59' transform='rotate(45 11.65 12.12)' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.62 3.74a1.86 1.86 0 0 1 1.86 -1.86h2.33a1.86 1.86 0 0 1 1.86 1.86v8.85h-6.06z' transform='rotate(45 11.65 12.12)'/><path d='M9.32 14.68h4.66v1.4l-1.16 1.86-2.56 1.16v-1.63l-0.93 -1.4z' transform='rotate(45 11.65 12.12)'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.73 20.5h6.52'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M8.62 3.74a1.86 1.86 0 0 1 1.86 -1.86h2.33a1.86 1.86 0 0 1 1.86 1.86v8.85h-6.06z' transform='rotate(45 11.65 12.12)'/><path d='M9.32 14.68h4.66v1.4l-1.16 1.86-2.56 1.16v-1.63l-0.93 -1.4z' transform='rotate(45 11.65 12.12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.62 3.74a1.86 1.86 0 0 1 1.86 -1.86h2.33a1.86 1.86 0 0 1 1.86 1.86v8.85h-6.06z' transform='rotate(45 11.65 12.12)'/><path d='M9.32 14.68h4.66v1.4l-1.16 1.86-2.56 1.16v-1.63l-0.93 -1.4z' transform='rotate(45 11.65 12.12)'/><path d='M3.73 20.5h6.52'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
