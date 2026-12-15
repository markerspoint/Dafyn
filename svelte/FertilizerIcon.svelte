<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 6h9.5l2 12.25a2 2 0 0 1-2 2.25H7.25a2 2 0 0 1-2-2.25z'/><rect x='6.5' y='3' width='11' height='3' rx='1.5'/><path d='M9.5 16.5c0-3 2-5 5-5 0 3-2 5-5 5z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 6h10' stroke-width='1.4'/><path d='M9.5 16.5c0-3 2-5 5-5 0 3-2 5-5 5z' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 6h9.5l2 12.25a2 2 0 0 1-2 2.25H7.25a2 2 0 0 1-2-2.25z'/><rect x='6.5' y='3' width='11' height='3' rx='1.5'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.25 6h9.5l2 12.25a2 2 0 0 1-2 2.25H7.25a2 2 0 0 1-2-2.25z'/><rect x='6.5' y='3' width='11' height='3' rx='1.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 6h9.5l2 12.25a2 2 0 0 1-2 2.25H7.25a2 2 0 0 1-2-2.25z'/><rect x='6.5' y='3' width='11' height='3' rx='1.5'/><path d='M9.5 16.5c0-3 2-5 5-5 0 3-2 5-5 5z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
