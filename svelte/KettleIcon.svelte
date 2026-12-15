<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.21 15.26a7.14 6.9 0 0 1 14.29 0v1.48a2.46 2.46 0 0 1 -2.46 2.46H8.68a2.46 2.46 0 0 1 -2.46 -2.46z'/><path d='M8.92 10.34C8.92 2.95 17.79 2.95 17.79 10.34M6.95 12.8 3.5 9.11'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M10.16 13.29h6.41'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M6.21 15.26a7.14 6.9 0 0 1 14.29 0v1.48a2.46 2.46 0 0 1 -2.46 2.46H8.68a2.46 2.46 0 0 1 -2.46 -2.46z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.16 13.29h6.41' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.21 15.26a7.14 6.9 0 0 1 14.29 0v1.48a2.46 2.46 0 0 1 -2.46 2.46H8.68a2.46 2.46 0 0 1 -2.46 -2.46z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.92 10.34C8.92 2.95 17.79 2.95 17.79 10.34M6.95 12.8 3.5 9.11'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.21 15.26a7.14 6.9 0 0 1 14.29 0v1.48a2.46 2.46 0 0 1 -2.46 2.46H8.68a2.46 2.46 0 0 1 -2.46 -2.46z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.21 15.26a7.14 6.9 0 0 1 14.29 0v1.48a2.46 2.46 0 0 1 -2.46 2.46H8.68a2.46 2.46 0 0 1 -2.46 -2.46z'/><path d='M8.92 10.34C8.92 2.95 17.79 2.95 17.79 10.34M6.95 12.8 3.5 9.11'/><path d='M10.16 13.29h6.41'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
