<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 8a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v1.25a2.75 2.75 0 0 0 0 5.5V16a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-1.25a2.75 2.75 0 0 0 0-5.5z'/><path d='M10.25 10.25a1.75 1.75 0 1 1 2.5 1.6c-.5.25-.75.6-.75 1.15v.25'/><circle cx='12' cy='15.75' r='.4' fill='currentColor'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.25 10.25a1.75 1.75 0 1 1 2.5 1.6c-.5.25-.75.6-.75 1.15v.25' stroke-width='1.8'/><circle cx='12' cy='15.75' r='1.1' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 8a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v1.25a2.75 2.75 0 0 0 0 5.5V16a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-1.25a2.75 2.75 0 0 0 0-5.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3 8a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v1.25a2.75 2.75 0 0 0 0 5.5V16a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-1.25a2.75 2.75 0 0 0 0-5.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 8a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v1.25a2.75 2.75 0 0 0 0 5.5V16a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-1.25a2.75 2.75 0 0 0 0-5.5z'/><path d='M10.25 10.25a1.75 1.75 0 1 1 2.5 1.6c-.5.25-.75.6-.75 1.15v.25'/><circle cx='12' cy='15.75' r='.4' fill='currentColor'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
