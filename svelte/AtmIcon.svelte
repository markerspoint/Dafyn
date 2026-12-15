<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.5' y='3.5' width='19' height='7.5' rx='3'/><path d='M6.5 11v7.5a2 2 0 0 0 2 2h7a2 2 0 0 0 2-2V11'/><path d='M6.5 7.25h11'/><circle cx='12' cy='15.75' r='1.75'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 12.25h14' stroke-width='1.5'/><path d='M6.5 7.25h11'/><circle cx='12' cy='15.75' r='1.75'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.5' y='3.5' width='19' height='7.5' rx='3'/><rect x='6.5' y='8' width='11' height='12.5' rx='2'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='2.5' y='3.5' width='19' height='7.5' rx='3'/><rect x='6.5' y='8' width='11' height='12.5' rx='2'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.5' y='3.5' width='19' height='7.5' rx='3'/><path d='M6.5 11v7.5a2 2 0 0 0 2 2h7a2 2 0 0 0 2-2V11'/><path d='M6.5 7.25h11'/><circle cx='12' cy='15.75' r='1.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
