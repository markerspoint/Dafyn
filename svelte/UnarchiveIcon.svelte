<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='4.09' width='17' height='4.72' rx='1.89'/><path d='M5.15 8.81v7.79a3.31 3.31 0 0 0 3.31 3.31h7.08a3.31 3.31 0 0 0 3.31 -3.31V8.81'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M12 17.07v-4.96M9.64 14.24 12 11.88l2.36 2.36'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='3.5' y='4.09' width='17' height='4.72' rx='1.89'/><path d='M5.15 8.81v7.79a3.31 3.31 0 0 0 3.31 3.31h7.08a3.31 3.31 0 0 0 3.31 -3.31V8.81z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 17.07v-4.96M9.64 14.24 12 11.88l2.36 2.36' stroke-width='2.2'/><path d='M4.44 8.81h15.11' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='4.09' width='17' height='4.72' rx='1.89'/><path d='M5.15 8.81v7.79a3.31 3.31 0 0 0 3.31 3.31h7.08a3.31 3.31 0 0 0 3.31 -3.31V8.81z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='4.09' width='17' height='4.72' rx='1.89'/><path d='M5.15 8.81v7.79a3.31 3.31 0 0 0 3.31 3.31h7.08a3.31 3.31 0 0 0 3.31 -3.31V8.81z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='4.09' width='17' height='4.72' rx='1.89'/><path d='M5.15 8.81v7.79a3.31 3.31 0 0 0 3.31 3.31h7.08a3.31 3.31 0 0 0 3.31 -3.31V8.81'/><path d='M12 17.07v-4.96M9.64 14.24 12 11.88l2.36 2.36'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
