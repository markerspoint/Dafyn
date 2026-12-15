<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.25' y='7.5' width='3.25' height='8.5' rx='1.5'/><rect x='18.5' y='8.5' width='3.25' height='8.5' rx='1.5'/><path d='M5.5 9.25 9.25 8a4 4 0 0 1 2.5 0l6.75 2.25v4.5l-2 1.25a1.6 1.6 0 0 1-2.75 1.25 1.6 1.6 0 0 1-2.9.5 1.6 1.6 0 0 1-2.85-.5 1.6 1.6 0 0 1-2.6-1.25L5.5 14.25z'/><path d='M18.5 11.25l-4.25 2M10.5 15.75v-1.5M13.25 16.5V15'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.5 11.25l-4.25 2M10.5 15.75v-1.5M13.25 16.5V15' stroke-width='1.6'/><path d='M5.5 6.5v11M18.5 7.5v11' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.25' y='7.5' width='3.25' height='8.5' rx='1.5'/><rect x='18.5' y='8.5' width='3.25' height='8.5' rx='1.5'/><path d='M5.5 9.25 9.25 8a4 4 0 0 1 2.5 0l6.75 2.25v4.5l-2 1.25a1.6 1.6 0 0 1-2.75 1.25 1.6 1.6 0 0 1-2.9.5 1.6 1.6 0 0 1-2.85-.5 1.6 1.6 0 0 1-2.6-1.25L5.5 14.25z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='2.25' y='7.5' width='3.25' height='8.5' rx='1.5'/><rect x='18.5' y='8.5' width='3.25' height='8.5' rx='1.5'/><path d='M5.5 9.25 9.25 8a4 4 0 0 1 2.5 0l6.75 2.25v4.5l-2 1.25a1.6 1.6 0 0 1-2.75 1.25 1.6 1.6 0 0 1-2.9.5 1.6 1.6 0 0 1-2.85-.5 1.6 1.6 0 0 1-2.6-1.25L5.5 14.25z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.25' y='7.5' width='3.25' height='8.5' rx='1.5'/><rect x='18.5' y='8.5' width='3.25' height='8.5' rx='1.5'/><path d='M5.5 9.25 9.25 8a4 4 0 0 1 2.5 0l6.75 2.25v4.5l-2 1.25a1.6 1.6 0 0 1-2.75 1.25 1.6 1.6 0 0 1-2.9.5 1.6 1.6 0 0 1-2.85-.5 1.6 1.6 0 0 1-2.6-1.25L5.5 14.25z'/><path d='M18.5 11.25l-4.25 2M10.5 15.75v-1.5M13.25 16.5V15'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
