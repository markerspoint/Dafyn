<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.25c2.5 2 4 5 4 8.5v5.75H8V10.75c0-3.5 1.5-6.5 4-8.5z' transform='rotate(45 12 12)'/><path d='M8 12.25 5.75 14.5v3.5L8 16.5zM16 12.25l2.25 2.25v3.5L16 16.5z' transform='rotate(45 12 12)'/><circle cx='12' cy='9.5' r='1.75' transform='rotate(45 12 12)'/><path d='M10.5 19.25v2M13.5 19.25v2' transform='rotate(45 12 12)'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='9.5' r='1.75' fill='black' transform='rotate(45 12 12)'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.25c2.5 2 4 5 4 8.5v5.75H8V10.75c0-3.5 1.5-6.5 4-8.5z' transform='rotate(45 12 12)'/><path d='M8 12.25 5.75 14.5v3.5L8 16.5zM16 12.25l2.25 2.25v3.5L16 16.5z' transform='rotate(45 12 12)'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.5 19.25v2M13.5 19.25v2' transform='rotate(45 12 12)'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 2.25c2.5 2 4 5 4 8.5v5.75H8V10.75c0-3.5 1.5-6.5 4-8.5z' transform='rotate(45 12 12)'/><path d='M8 12.25 5.75 14.5v3.5L8 16.5zM16 12.25l2.25 2.25v3.5L16 16.5z' transform='rotate(45 12 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.25c2.5 2 4 5 4 8.5v5.75H8V10.75c0-3.5 1.5-6.5 4-8.5z' transform='rotate(45 12 12)'/><path d='M8 12.25 5.75 14.5v3.5L8 16.5zM16 12.25l2.25 2.25v3.5L16 16.5z' transform='rotate(45 12 12)'/><circle cx='12' cy='9.5' r='1.75' transform='rotate(45 12 12)'/><path d='M10.5 19.25v2M13.5 19.25v2' transform='rotate(45 12 12)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
