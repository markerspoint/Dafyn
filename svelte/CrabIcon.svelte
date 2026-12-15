<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='12' cy='14.75' rx='6' ry='4.25'/><path d='M5.5 7 5.93 4.54A2.5 2.5 0 1 0 7.85 6.15z'/><path d='M18.5 7l-.43-2.46A2.5 2.5 0 1 1 16.15 6.15z'/><path d='M10 13.75v0.01M14 13.75v0.01'/><path d='M8.25 11.5 6.75 9.25M15.75 11.5l1.5-2.25M6 14.5H3.25M6.5 17.25 4 19M18 14.5h2.75M17.5 17.25 20 19'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10 13.75v0.01M14 13.75v0.01'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='12' cy='14.75' rx='6' ry='4.25'/><path d='M5.5 7 5.93 4.54A2.5 2.5 0 1 0 7.85 6.15z'/><path d='M18.5 7l-.43-2.46A2.5 2.5 0 1 1 16.15 6.15z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.25 11.5 6.75 9.25M15.75 11.5l1.5-2.25M6 14.5H3.25M6.5 17.25 4 19M18 14.5h2.75M17.5 17.25 20 19'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><ellipse cx='12' cy='14.75' rx='6' ry='4.25'/><path d='M5.5 7 5.93 4.54A2.5 2.5 0 1 0 7.85 6.15z'/><path d='M18.5 7l-.43-2.46A2.5 2.5 0 1 1 16.15 6.15z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='12' cy='14.75' rx='6' ry='4.25'/><path d='M5.5 7 5.93 4.54A2.5 2.5 0 1 0 7.85 6.15z'/><path d='M18.5 7l-.43-2.46A2.5 2.5 0 1 1 16.15 6.15z'/><path d='M10 13.75v0.01M14 13.75v0.01'/><path d='M8.25 11.5 6.75 9.25M15.75 11.5l1.5-2.25M6 14.5H3.25M6.5 17.25 4 19M18 14.5h2.75M17.5 17.25 20 19'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
