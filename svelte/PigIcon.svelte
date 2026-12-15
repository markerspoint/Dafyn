<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.7 7.7 5 3.75a.6.6 0 0 1 .75-.75L9.5 5.93M17.3 7.7 19 3.75a.6.6 0 0 0-.75-.75L14.5 5.93'/><circle cx='12' cy='13' r='7.5'/><ellipse cx='12' cy='15.25' rx='3.25' ry='2.25'/><path d='M11 15.25v.01M13 15.25v.01'/><path d='M8.75 10.75v0.25M15.25 10.75v0.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='12' cy='15.25' rx='3.25' ry='2.25'/><path d='M11 15.25v.01M13 15.25v.01'/><path d='M8.75 10.75v0.25M15.25 10.75v0.25'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.7 7.7 5 3.75a.6.6 0 0 1 .75-.75L9.5 5.93z'/><path d='M17.3 7.7 19 3.75a.6.6 0 0 0-.75-.75L14.5 5.93z'/><circle cx='12' cy='13' r='7.5'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.7 7.7 5 3.75a.6.6 0 0 1 .75-.75L9.5 5.93z'/><path d='M17.3 7.7 19 3.75a.6.6 0 0 0-.75-.75L14.5 5.93z'/><circle cx='12' cy='13' r='7.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.7 7.7 5 3.75a.6.6 0 0 1 .75-.75L9.5 5.93M17.3 7.7 19 3.75a.6.6 0 0 0-.75-.75L14.5 5.93'/><circle cx='12' cy='13' r='7.5'/><ellipse cx='12' cy='15.25' rx='3.25' ry='2.25'/><path d='M11 15.25v.01M13 15.25v.01'/><path d='M8.75 10.75v0.25M15.25 10.75v0.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
