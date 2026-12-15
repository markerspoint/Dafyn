<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='4' width='3.5' height='16.5' rx='1.75'/><path d='M6.25 11.5h13a2 2 0 0 1 2 2v1.5a2 2 0 0 1-2 2h-13'/><rect x='7.25' y='7.5' width='5.5' height='4' rx='2'/><path d='M19.25 17v3.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.25 11.5v5.5' stroke-width='1.5'/><path d='M7 11.5h6' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='4' width='3.5' height='16.5' rx='1.75'/><rect x='4.5' y='11.5' width='16.75' height='5.5' rx='2'/><rect x='7.25' y='7.5' width='5.5' height='4' rx='2'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.25 17v3.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='2.75' y='4' width='3.5' height='16.5' rx='1.75'/><rect x='4.5' y='11.5' width='16.75' height='5.5' rx='2'/><rect x='7.25' y='7.5' width='5.5' height='4' rx='2'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='4' width='3.5' height='16.5' rx='1.75'/><path d='M6.25 11.5h13a2 2 0 0 1 2 2v1.5a2 2 0 0 1-2 2h-13'/><rect x='7.25' y='7.5' width='5.5' height='4' rx='2'/><path d='M19.25 17v3.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
