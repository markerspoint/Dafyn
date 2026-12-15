<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.81 3.5h5.51a3.68 3.68 0 0 1 3.68 3.68v9.65a3.68 3.68 0 0 1 -3.68 3.68h-4.82v-2.76h-1.38a0.92 0.92 0 0 1 -0.92 -0.92v-1.38H6.14a1.15 1.15 0 0 1 -0.96 -1.75L8.66 8.78C9.35 7.41 9.81 5.57 9.81 3.5z'/><path d='M7.97 12.69a1.38 1.38 0 0 1 1.84 -1.15'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.97 12.69a1.38 1.38 0 0 1 1.84 -1.15' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.81 3.5h5.51a3.68 3.68 0 0 1 3.68 3.68v9.65a3.68 3.68 0 0 1 -3.68 3.68h-4.82v-2.76h-1.38a0.92 0.92 0 0 1 -0.92 -0.92v-1.38H6.14a1.15 1.15 0 0 1 -0.96 -1.75L8.66 8.78C9.35 7.41 9.81 5.57 9.81 3.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M9.81 3.5h5.51a3.68 3.68 0 0 1 3.68 3.68v9.65a3.68 3.68 0 0 1 -3.68 3.68h-4.82v-2.76h-1.38a0.92 0.92 0 0 1 -0.92 -0.92v-1.38H6.14a1.15 1.15 0 0 1 -0.96 -1.75L8.66 8.78C9.35 7.41 9.81 5.57 9.81 3.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.81 3.5h5.51a3.68 3.68 0 0 1 3.68 3.68v9.65a3.68 3.68 0 0 1 -3.68 3.68h-4.82v-2.76h-1.38a0.92 0.92 0 0 1 -0.92 -0.92v-1.38H6.14a1.15 1.15 0 0 1 -0.96 -1.75L8.66 8.78C9.35 7.41 9.81 5.57 9.81 3.5z'/><path d='M7.97 12.69a1.38 1.38 0 0 1 1.84 -1.15'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
