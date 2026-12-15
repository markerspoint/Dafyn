<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.25 19v-4.5a8.75 8.75 0 0 1 17.5 0V19'/><path d='M6.25 19v-4.5a5.75 5.75 0 0 1 11.5 0V19'/><path d='M9.25 19v-4.5a2.75 2.75 0 0 1 5.5 0V19'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.25 19v-4.5a5.75 5.75 0 0 1 11.5 0V19' stroke-width='2'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.25 19v-4.5a8.75 8.75 0 0 1 17.5 0V19h-6v-4.5a2.75 2.75 0 0 0-5.5 0V19z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.25 19v-4.5a8.75 8.75 0 0 1 17.5 0V19h-6v-4.5a2.75 2.75 0 0 0-5.5 0V19z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.25 19v-4.5a8.75 8.75 0 0 1 17.5 0V19'/><path d='M6.25 19v-4.5a5.75 5.75 0 0 1 11.5 0V19'/><path d='M9.25 19v-4.5a2.75 2.75 0 0 1 5.5 0V19'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
