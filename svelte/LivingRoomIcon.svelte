<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 11V8.5a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3V11'/><rect x='2.5' y='10.5' width='4' height='8' rx='2'/><rect x='17.5' y='10.5' width='4' height='8' rx='2'/><path d='M6.5 14.5h11M6.5 18.5h11'/><path d='M5 18.5v2M19 18.5v2'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 12.25v5.5M17.5 12.25v5.5' stroke-width='1.5'/><path d='M7.5 14.5h9' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 11V8.5a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3V11z'/><rect x='2.5' y='10.5' width='4' height='8' rx='2'/><rect x='17.5' y='10.5' width='4' height='8' rx='2'/><rect x='6.5' y='11' width='11' height='7.5' rx='0.5'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 18.5v2M19 18.5v2'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5 11V8.5a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3V11z'/><rect x='2.5' y='10.5' width='4' height='8' rx='2'/><rect x='17.5' y='10.5' width='4' height='8' rx='2'/><rect x='6.5' y='11' width='11' height='7.5' rx='0.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 11V8.5a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3V11'/><rect x='2.5' y='10.5' width='4' height='8' rx='2'/><rect x='17.5' y='10.5' width='4' height='8' rx='2'/><path d='M6.5 14.5h11M6.5 18.5h11'/><path d='M5 18.5v2M19 18.5v2'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
