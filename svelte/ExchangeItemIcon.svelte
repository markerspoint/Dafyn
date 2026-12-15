<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.73' y='3.73' width='7.35' height='7.35' rx='1.84'/><rect x='12.92' y='12.92' width='7.35' height='7.35' rx='1.84'/><path d='M13.84 5.57h2.07a2.76 2.76 0 0 1 2.76 2.76v1.84M16.82 8.55l1.84 1.84 1.84 -1.84M10.16 18.43H8.09a2.76 2.76 0 0 1 -2.76 -2.76v-1.84M3.5 15.45l1.84 -1.84 1.84 1.84'/><path d='M7.41 3.73v2.3M16.59 12.92v2.3'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.41 4.19v1.84M16.59 13.38v1.84' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.73' y='3.73' width='7.35' height='7.35' rx='1.84'/><rect x='12.92' y='12.92' width='7.35' height='7.35' rx='1.84'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.84 5.57h2.07a2.76 2.76 0 0 1 2.76 2.76v1.84M16.82 8.55l1.84 1.84 1.84 -1.84M10.16 18.43H8.09a2.76 2.76 0 0 1 -2.76 -2.76v-1.84M3.5 15.45l1.84 -1.84 1.84 1.84'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.73' y='3.73' width='7.35' height='7.35' rx='1.84'/><rect x='12.92' y='12.92' width='7.35' height='7.35' rx='1.84'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.73' y='3.73' width='7.35' height='7.35' rx='1.84'/><rect x='12.92' y='12.92' width='7.35' height='7.35' rx='1.84'/><path d='M13.84 5.57h2.07a2.76 2.76 0 0 1 2.76 2.76v1.84M16.82 8.55l1.84 1.84 1.84 -1.84M10.16 18.43H8.09a2.76 2.76 0 0 1 -2.76 -2.76v-1.84M3.5 15.45l1.84 -1.84 1.84 1.84'/><path d='M7.41 3.73v2.3M16.59 12.92v2.3'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
