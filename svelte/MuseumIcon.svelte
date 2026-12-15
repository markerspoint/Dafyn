<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 9.15L3.5 9.15Q3.5 8.2 4.33 7.77L10.95 4.26Q12 3.72 13.05 4.26L19.67 7.77Q20.5 8.2 20.5 9.15L20.5 9.15Q20.5 10.09 19.56 10.09L4.44 10.09Q3.5 10.09 3.5 9.15z'/><path d='M5.15 10.09v9.92h13.69V10.09'/><path d='M10.58 20.01v-3.31a1.42 1.42 0 0 1 2.83 0v3.31'/><path d='M7.75 13.16v4.25M16.25 13.16v4.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.58 20.01v-3.31a1.42 1.42 0 0 1 2.83 0v3.31z' fill='black'/><path d='M7.75 13.16v4.25M16.25 13.16v4.25'/><path d='M4.92 10.66h14.17' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 9.15L3.5 9.15Q3.5 8.2 4.33 7.77L10.95 4.26Q12 3.72 13.05 4.26L19.67 7.77Q20.5 8.2 20.5 9.15L20.5 9.15Q20.5 10.09 19.56 10.09L4.44 10.09Q3.5 10.09 3.5 9.15z'/><rect x='4.92' y='10.09' width='14.17' height='9.92' rx='1.42'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 9.15L3.5 9.15Q3.5 8.2 4.33 7.77L10.95 4.26Q12 3.72 13.05 4.26L19.67 7.77Q20.5 8.2 20.5 9.15L20.5 9.15Q20.5 10.09 19.56 10.09L4.44 10.09Q3.5 10.09 3.5 9.15z'/><rect x='4.92' y='10.09' width='14.17' height='9.92' rx='1.42'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 9.15L3.5 9.15Q3.5 8.2 4.33 7.77L10.95 4.26Q12 3.72 13.05 4.26L19.67 7.77Q20.5 8.2 20.5 9.15L20.5 9.15Q20.5 10.09 19.56 10.09L4.44 10.09Q3.5 10.09 3.5 9.15z'/><path d='M5.15 10.09v9.92h13.69V10.09'/><path d='M10.58 20.01v-3.31a1.42 1.42 0 0 1 2.83 0v3.31'/><path d='M7.75 13.16v4.25M16.25 13.16v4.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
