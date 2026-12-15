<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.25' cy='7.25' r='3.25'/><circle cx='6.25' cy='16.75' r='3.25'/><path d='M9.1 8.9 20.5 16.75M9.1 15.1 20.5 7.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.25' cy='7.25' r='1' fill='black'/><circle cx='6.25' cy='16.75' r='1' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.25 4a3.25 3.25 0 1 1 0 6.5 3.25 3.25 0 0 1 0-6.5z'/><path d='M6.25 13.5a3.25 3.25 0 1 1 0 6.5 3.25 3.25 0 0 1 0-6.5z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.1 8.9 20.5 16.75M9.1 15.1 20.5 7.25'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.25 4a3.25 3.25 0 1 1 0 6.5 3.25 3.25 0 0 1 0-6.5z'/><path d='M6.25 13.5a3.25 3.25 0 1 1 0 6.5 3.25 3.25 0 0 1 0-6.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.25' cy='7.25' r='3.25'/><circle cx='6.25' cy='16.75' r='3.25'/><path d='M9.1 8.9 20.5 16.75M9.1 15.1 20.5 7.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
