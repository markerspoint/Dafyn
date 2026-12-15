<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 8.25C7.25 7 9.5 6.5 12 6.5s4.75.5 7 1.75V12c0 4.4-3.1 7.5-7 7.5s-7-3.1-7-7.5z'/><path d='M5 9.5H3.75a1.25 1.25 0 0 0-1.25 1.25v1.5c0 .9.6 1.6 1.5 1.85L5.5 14.5M19 9.5h1.25a1.25 1.25 0 0 1 1.25 1.25v1.5c0 .9-.6 1.6-1.5 1.85l-1.5.4'/><path d='M8.5 11h7M9 14.5h6'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 11h7M9 14.5h6' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 8.25C7.25 7 9.5 6.5 12 6.5s4.75.5 7 1.75V12c0 4.4-3.1 7.5-7 7.5s-7-3.1-7-7.5z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 9.5H3.75a1.25 1.25 0 0 0-1.25 1.25v1.5c0 .9.6 1.6 1.5 1.85L5.5 14.5M19 9.5h1.25a1.25 1.25 0 0 1 1.25 1.25v1.5c0 .9-.6 1.6-1.5 1.85l-1.5.4'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5 8.25C7.25 7 9.5 6.5 12 6.5s4.75.5 7 1.75V12c0 4.4-3.1 7.5-7 7.5s-7-3.1-7-7.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 8.25C7.25 7 9.5 6.5 12 6.5s4.75.5 7 1.75V12c0 4.4-3.1 7.5-7 7.5s-7-3.1-7-7.5z'/><path d='M5 9.5H3.75a1.25 1.25 0 0 0-1.25 1.25v1.5c0 .9.6 1.6 1.5 1.85L5.5 14.5M19 9.5h1.25a1.25 1.25 0 0 1 1.25 1.25v1.5c0 .9-.6 1.6-1.5 1.85l-1.5.4'/><path d='M8.5 11h7M9 14.5h6'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
