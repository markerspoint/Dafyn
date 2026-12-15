<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 11V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v6'/><rect x='3' y='11' width='18' height='9.5' rx='3'/><path d='M3.75 12.5 12 17.25l8.25-4.75'/><path d='M9.25 6.5h5.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 12.5 12 17.25l8.25-4.75'/><path d='M9.25 6.5h5.5'/><path d='M6.5 11h11' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 11V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v6z'/><rect x='3' y='11' width='18' height='9.5' rx='3'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6 11V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v6z'/><rect x='3' y='11' width='18' height='9.5' rx='3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 11V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v6'/><rect x='3' y='11' width='18' height='9.5' rx='3'/><path d='M3.75 12.5 12 17.25l8.25-4.75'/><path d='M9.25 6.5h5.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
