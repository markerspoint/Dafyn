<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.5' y='9' width='19' height='11.5' rx='3'/><path d='M5.5 9V5.5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2V9'/><circle cx='12' cy='6.25' r='1.25'/><path d='M2.75 11.25l8.1 4.2a2.5 2.5 0 0 0 2.3 0l8.1-4.2'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 8.25h15' stroke-width='1.5'/><circle cx='12' cy='6.25' r='1.25'/><path d='M2.75 11.25l8.1 4.2a2.5 2.5 0 0 0 2.3 0l8.1-4.2'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.5' y='9' width='19' height='11.5' rx='3'/><rect x='5.5' y='3.5' width='13' height='7' rx='2'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='2.5' y='9' width='19' height='11.5' rx='3'/><rect x='5.5' y='3.5' width='13' height='7' rx='2'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.5' y='9' width='19' height='11.5' rx='3'/><path d='M5.5 9V5.5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2V9'/><circle cx='12' cy='6.25' r='1.25'/><path d='M2.75 11.25l8.1 4.2a2.5 2.5 0 0 0 2.3 0l8.1-4.2'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
