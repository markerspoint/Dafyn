<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='9.5' y='3.25' width='11' height='9.5' rx='2.75'/><circle cx='5.75' cy='9.25' r='2'/><path d='M3 20.75v-4a2.75 2.75 0 0 1 5.5 0v4'/><path d='M8.5 15.25l3.75-3.25'/><path d='M13 6.75h4.5M13 9.5h2.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13 6.75h4.5M13 9.5h2.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='9.5' y='3.25' width='11' height='9.5' rx='2.75'/><circle cx='5.75' cy='9.25' r='2'/><path d='M3 20.75v-4a2.75 2.75 0 0 1 5.5 0v4z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 15.25l3.75-3.25'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='9.5' y='3.25' width='11' height='9.5' rx='2.75'/><circle cx='5.75' cy='9.25' r='2'/><path d='M3 20.75v-4a2.75 2.75 0 0 1 5.5 0v4z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='9.5' y='3.25' width='11' height='9.5' rx='2.75'/><circle cx='5.75' cy='9.25' r='2'/><path d='M3 20.75v-4a2.75 2.75 0 0 1 5.5 0v4'/><path d='M8.5 15.25l3.75-3.25'/><path d='M13 6.75h4.5M13 9.5h2.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
