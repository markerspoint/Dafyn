<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect transform='rotate(-45 8.25 15.75)' x='3.75' y='12.75' width='9' height='6' rx='3'/><rect transform='rotate(-45 15.75 8.25)' x='11.25' y='5.25' width='9' height='6' rx='3'/><path d='M8.75 3.5v2.25M3.5 8.75h2.25M15.25 20.5v-2.25M20.5 15.25h-2.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path transform='rotate(-45 8.25 15.75)' d='M7 15.75h2.5'/><path transform='rotate(-45 15.75 8.25)' d='M14.5 8.25h2.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect transform='rotate(-45 8.25 15.75)' x='3.75' y='12.75' width='9' height='6' rx='3'/><rect transform='rotate(-45 15.75 8.25)' x='11.25' y='5.25' width='9' height='6' rx='3'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.75 3.5v2.25M3.5 8.75h2.25M15.25 20.5v-2.25M20.5 15.25h-2.25'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect transform='rotate(-45 8.25 15.75)' x='3.75' y='12.75' width='9' height='6' rx='3'/><rect transform='rotate(-45 15.75 8.25)' x='11.25' y='5.25' width='9' height='6' rx='3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect transform='rotate(-45 8.25 15.75)' x='3.75' y='12.75' width='9' height='6' rx='3'/><rect transform='rotate(-45 15.75 8.25)' x='11.25' y='5.25' width='9' height='6' rx='3'/><path d='M8.75 3.5v2.25M3.5 8.75h2.25M15.25 20.5v-2.25M20.5 15.25h-2.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
