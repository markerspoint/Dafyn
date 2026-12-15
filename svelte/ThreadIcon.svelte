<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5' y='2.75' width='14' height='3.25' rx='1.5'/><rect x='5' y='18' width='14' height='3.25' rx='1.5'/><path d='M7 6v12M17 6v12'/><path d='M7 10.5l10-2M7 15l10-2'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 6h16M4 18h16' stroke-width='1.5'/><path d='M7 10.5l10-2M7 15l10-2' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5' y='2.75' width='14' height='3.25' rx='1.5'/><rect x='5' y='18' width='14' height='3.25' rx='1.5'/><rect x='7' y='6' width='10' height='12' rx='0'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='5' y='2.75' width='14' height='3.25' rx='1.5'/><rect x='5' y='18' width='14' height='3.25' rx='1.5'/><rect x='7' y='6' width='10' height='12' rx='0'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5' y='2.75' width='14' height='3.25' rx='1.5'/><rect x='5' y='18' width='14' height='3.25' rx='1.5'/><path d='M7 6v12M17 6v12'/><path d='M7 10.5l10-2M7 15l10-2'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
