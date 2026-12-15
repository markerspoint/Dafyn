<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 4h8a1.5 1.5 0 0 1 1.2.6l3 4a1.5 1.5 0 0 1-.05 1.85l-7 8.6a1.5 1.5 0 0 1-2.3 0l-7-8.6a1.5 1.5 0 0 1-.05-1.85l3-4A1.5 1.5 0 0 1 8 4z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M4 9.25h16M9.5 9.25 12 18.5l2.5-9.25'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M8 4h8a1.5 1.5 0 0 1 1.2.6l3 4a1.5 1.5 0 0 1-.05 1.85l-7 8.6a1.5 1.5 0 0 1-2.3 0l-7-8.6a1.5 1.5 0 0 1-.05-1.85l3-4A1.5 1.5 0 0 1 8 4z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 9.25h16M9.5 9.25 12 18M14.5 9.25 12 18' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 4h8a1.5 1.5 0 0 1 1.2.6l3 4a1.5 1.5 0 0 1-.05 1.85l-7 8.6a1.5 1.5 0 0 1-2.3 0l-7-8.6a1.5 1.5 0 0 1-.05-1.85l3-4A1.5 1.5 0 0 1 8 4z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M8 4h8a1.5 1.5 0 0 1 1.2.6l3 4a1.5 1.5 0 0 1-.05 1.85l-7 8.6a1.5 1.5 0 0 1-2.3 0l-7-8.6a1.5 1.5 0 0 1-.05-1.85l3-4A1.5 1.5 0 0 1 8 4z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 4h8a1.5 1.5 0 0 1 1.2.6l3 4a1.5 1.5 0 0 1-.05 1.85l-7 8.6a1.5 1.5 0 0 1-2.3 0l-7-8.6a1.5 1.5 0 0 1-.05-1.85l3-4A1.5 1.5 0 0 1 8 4z'/><path d='M4 9.25h16M9.5 9.25 12 18.5l2.5-9.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
