<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.75 15V12.75H7.5A2.5 2.5 0 0 1 5 10.25V8.25a1.25 1.25 0 0 1 2.5 0v2h2.25V5.25a2.25 2.25 0 0 1 4.5 0V8.75h2.25v-2a1.25 1.25 0 0 1 2.5 0v2A2.5 2.5 0 0 1 16.5 11.25H14.25V15'/><path d='M6.5 15h11l-1.15 5.2a1.75 1.75 0 0 1-1.7 1.3h-5.3a1.75 1.75 0 0 1-1.7-1.3z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.75 15h4.5' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.75 15V12.75H7.5A2.5 2.5 0 0 1 5 10.25V8.25a1.25 1.25 0 0 1 2.5 0v2h2.25V5.25a2.25 2.25 0 0 1 4.5 0V8.75h2.25v-2a1.25 1.25 0 0 1 2.5 0v2A2.5 2.5 0 0 1 16.5 11.25H14.25V15z'/><path d='M6.5 15h11l-1.15 5.2a1.75 1.75 0 0 1-1.7 1.3h-5.3a1.75 1.75 0 0 1-1.7-1.3z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M9.75 15V12.75H7.5A2.5 2.5 0 0 1 5 10.25V8.25a1.25 1.25 0 0 1 2.5 0v2h2.25V5.25a2.25 2.25 0 0 1 4.5 0V8.75h2.25v-2a1.25 1.25 0 0 1 2.5 0v2A2.5 2.5 0 0 1 16.5 11.25H14.25V15z'/><path d='M6.5 15h11l-1.15 5.2a1.75 1.75 0 0 1-1.7 1.3h-5.3a1.75 1.75 0 0 1-1.7-1.3z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.75 15V12.75H7.5A2.5 2.5 0 0 1 5 10.25V8.25a1.25 1.25 0 0 1 2.5 0v2h2.25V5.25a2.25 2.25 0 0 1 4.5 0V8.75h2.25v-2a1.25 1.25 0 0 1 2.5 0v2A2.5 2.5 0 0 1 16.5 11.25H14.25V15'/><path d='M6.5 15h11l-1.15 5.2a1.75 1.75 0 0 1-1.7 1.3h-5.3a1.75 1.75 0 0 1-1.7-1.3z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
