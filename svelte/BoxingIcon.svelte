<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7' y='3' width='13' height='12.5' rx='5'/><path d='M7 8.75H6.25A2.5 2.5 0 0 0 3.75 11.25v.5A3.75 3.75 0 0 0 7.5 15.5'/><path d='M8.75 15.5v3.25a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V15.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.75 15.5h10' stroke-width='1.5'/><path d='M7.6 9.25v4.5' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7' y='3' width='13' height='12.5' rx='5'/><path d='M7 8.75H6.25A2.5 2.5 0 0 0 3.75 11.25v.5A3.75 3.75 0 0 0 7.5 15.5V8.75z'/><rect x='8.75' y='13' width='10' height='7.75' rx='2'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='7' y='3' width='13' height='12.5' rx='5'/><path d='M7 8.75H6.25A2.5 2.5 0 0 0 3.75 11.25v.5A3.75 3.75 0 0 0 7.5 15.5V8.75z'/><rect x='8.75' y='13' width='10' height='7.75' rx='2'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7' y='3' width='13' height='12.5' rx='5'/><path d='M7 8.75H6.25A2.5 2.5 0 0 0 3.75 11.25v.5A3.75 3.75 0 0 0 7.5 15.5'/><path d='M8.75 15.5v3.25a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V15.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
