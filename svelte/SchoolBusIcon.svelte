<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.5' y='4' width='19' height='13.5' rx='3.5'/><path d='M5 17.5a2.25 2.25 0 0 0 4.5 0M14.5 17.5a2.25 2.25 0 0 0 4.5 0'/><rect x='5.5' y='7.25' width='5' height='3.5' rx='1.25'/><rect x='13.5' y='7.25' width='5' height='3.5' rx='1.25'/><path d='M5.5 14h1M17.5 14h1'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.5' y='7.25' width='5' height='3.5' rx='1.25' fill='black'/><rect x='13.5' y='7.25' width='5' height='3.5' rx='1.25' fill='black'/><path d='M5.5 14h1M17.5 14h1'/><path d='M4 17.5h16' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.5' y='4' width='19' height='13.5' rx='3.5'/><path d='M5 17.5a2.25 2.25 0 0 0 4.5 0z'/><path d='M14.5 17.5a2.25 2.25 0 0 0 4.5 0z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='2.5' y='4' width='19' height='13.5' rx='3.5'/><path d='M5 17.5a2.25 2.25 0 0 0 4.5 0z'/><path d='M14.5 17.5a2.25 2.25 0 0 0 4.5 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.5' y='4' width='19' height='13.5' rx='3.5'/><path d='M5 17.5a2.25 2.25 0 0 0 4.5 0M14.5 17.5a2.25 2.25 0 0 0 4.5 0'/><rect x='5.5' y='7.25' width='5' height='3.5' rx='1.25'/><rect x='13.5' y='7.25' width='5' height='3.5' rx='1.25'/><path d='M5.5 14h1M17.5 14h1'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
