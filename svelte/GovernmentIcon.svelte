<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 9.5a5 5 0 0 1 10 0z'/><rect x='3.5' y='9.5' width='17' height='2.75' rx='1.25'/><path d='M6.5 13.5v3.5M10.25 13.5v3.5M13.75 13.5v3.5M17.5 13.5v3.5'/><rect x='3' y='17.75' width='18' height='2.75' rx='1.25'/><path d='M12 4.5V2.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 9.5h15' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 9.5a5 5 0 0 1 10 0z'/><rect x='3.5' y='9.5' width='17' height='2.75' rx='1.25'/><rect x='3' y='17.75' width='18' height='2.75' rx='1.25'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 13.5v3.5M10.25 13.5v3.5M13.75 13.5v3.5M17.5 13.5v3.5'/><path d='M12 4.5V2.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7 9.5a5 5 0 0 1 10 0z'/><rect x='3.5' y='9.5' width='17' height='2.75' rx='1.25'/><rect x='3' y='17.75' width='18' height='2.75' rx='1.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 9.5a5 5 0 0 1 10 0z'/><rect x='3.5' y='9.5' width='17' height='2.75' rx='1.25'/><path d='M6.5 13.5v3.5M10.25 13.5v3.5M13.75 13.5v3.5M17.5 13.5v3.5'/><rect x='3' y='17.75' width='18' height='2.75' rx='1.25'/><path d='M12 4.5V2.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
