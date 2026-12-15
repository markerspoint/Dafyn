<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.75' y='2.75' width='12.75' height='9' rx='1.75'/><path d='M11.25 9l2.25-2.25 2 1.5 3-3'/><circle cx='5.25' cy='11.75' r='2.25'/><path d='M2 20.5V19a3.5 3.5 0 0 1 3.5-3.5h1A3.5 3.5 0 0 1 10 19v1.5'/><path d='M9.25 16.5l3.5-3.75'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.25 9l2.25-2.25 2 1.5 3-3' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.75' y='2.75' width='12.75' height='9' rx='1.75'/><circle cx='5.25' cy='11.75' r='2.25'/><path d='M2 20.5V19a3.5 3.5 0 0 1 3.5-3.5h1A3.5 3.5 0 0 1 10 19v1.5z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.25 16.5l3.5-3.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='8.75' y='2.75' width='12.75' height='9' rx='1.75'/><circle cx='5.25' cy='11.75' r='2.25'/><path d='M2 20.5V19a3.5 3.5 0 0 1 3.5-3.5h1A3.5 3.5 0 0 1 10 19v1.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.75' y='2.75' width='12.75' height='9' rx='1.75'/><path d='M11.25 9l2.25-2.25 2 1.5 3-3'/><circle cx='5.25' cy='11.75' r='2.25'/><path d='M2 20.5V19a3.5 3.5 0 0 1 3.5-3.5h1A3.5 3.5 0 0 1 10 19v1.5'/><path d='M9.25 16.5l3.5-3.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
