<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='3' width='18' height='3.5' rx='1.75'/><rect x='8' y='6.5' width='8' height='9' rx='2'/><rect x='10' y='15.5' width='4' height='2' rx='0.5'/><path d='M12 17.5v3'/><path d='M10.75 10h2.5M10.75 12.5h2.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 6.5h7' stroke-width='1.5'/><path d='M10.75 10h2.5M10.75 12.5h2.5' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='3' width='18' height='3.5' rx='1.75'/><rect x='8' y='6.5' width='8' height='9' rx='2'/><rect x='10' y='15.5' width='4' height='2' rx='0.5'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 17.5v3'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3' y='3' width='18' height='3.5' rx='1.75'/><rect x='8' y='6.5' width='8' height='9' rx='2'/><rect x='10' y='15.5' width='4' height='2' rx='0.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='3' width='18' height='3.5' rx='1.75'/><rect x='8' y='6.5' width='8' height='9' rx='2'/><rect x='10' y='15.5' width='4' height='2' rx='0.5'/><path d='M12 17.5v3'/><path d='M10.75 10h2.5M10.75 12.5h2.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
