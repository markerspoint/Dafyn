<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.9 7.6a3.25 3.25 0 0 1 6.2 0'/><circle cx='12' cy='13.75' r='6.75'/><path d='M12 7.5v12.5'/><path d='M8.75 12v.01M15.25 12v.01M8.75 16.25v.01M15.25 16.25v.01'/><path d='M10.25 4.75 9 2.75M13.75 4.75 15 2.75'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 8a6.75 6.75 0 0 1 7 0' stroke-width='1.5'/><path d='M12 7.5v12.5'/><path d='M8.75 12v.01M15.25 12v.01M8.75 16.25v.01M15.25 16.25v.01'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.75 7.6a3.25 3.25 0 0 1 6.5 0z'/><circle cx='12' cy='13.75' r='6.75'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.25 4.75 9 2.75M13.75 4.75 15 2.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M8.75 7.6a3.25 3.25 0 0 1 6.5 0z'/><circle cx='12' cy='13.75' r='6.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.9 7.6a3.25 3.25 0 0 1 6.2 0'/><circle cx='12' cy='13.75' r='6.75'/><path d='M12 7.5v12.5'/><path d='M8.75 12v.01M15.25 12v.01M8.75 16.25v.01M15.25 16.25v.01'/><path d='M10.25 4.75 9 2.75M13.75 4.75 15 2.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
