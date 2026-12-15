<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.5c2.9 1.9 4.5 5 4.5 9V16a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1v-4.5c0-4 1.6-7.1 4.5-9z'/><path d='M7.5 12.25 5.4 14.1a1.5 1.5 0 0 0-.4 1.1v2.8l2.5-1.5zM16.5 12.25l2.1 1.85a1.5 1.5 0 0 1 .4 1.1v2.8l-2.5-1.5z'/><circle cx='12' cy='9.5' r='1.75'/><path d='M10.5 19.5v1.5M13.5 19.5v1.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='9.5' r='1.75' fill='black'/><path d='M7.5 12.5V16.5M16.5 12.5V16.5' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.5c2.9 1.9 4.5 5 4.5 9V16a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1v-4.5c0-4 1.6-7.1 4.5-9z'/><path d='M7.5 12.25 5.4 14.1a1.5 1.5 0 0 0-.4 1.1v2.8l2.5-1.5zM16.5 12.25l2.1 1.85a1.5 1.5 0 0 1 .4 1.1v2.8l-2.5-1.5z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.5 19.5v1.5M13.5 19.5v1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 2.5c2.9 1.9 4.5 5 4.5 9V16a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1v-4.5c0-4 1.6-7.1 4.5-9z'/><path d='M7.5 12.25 5.4 14.1a1.5 1.5 0 0 0-.4 1.1v2.8l2.5-1.5zM16.5 12.25l2.1 1.85a1.5 1.5 0 0 1 .4 1.1v2.8l-2.5-1.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.5c2.9 1.9 4.5 5 4.5 9V16a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1v-4.5c0-4 1.6-7.1 4.5-9z'/><path d='M7.5 12.25 5.4 14.1a1.5 1.5 0 0 0-.4 1.1v2.8l2.5-1.5zM16.5 12.25l2.1 1.85a1.5 1.5 0 0 1 .4 1.1v2.8l-2.5-1.5z'/><circle cx='12' cy='9.5' r='1.75'/><path d='M10.5 19.5v1.5M13.5 19.5v1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
