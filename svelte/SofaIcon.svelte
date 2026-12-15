<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 10a2 2 0 0 1 2 2v2.5h11V12a2 2 0 0 1 4 0v4.5a2 2 0 0 1-2 2h-15a2 2 0 0 1-2-2V12a2 2 0 0 1 2-2z'/><path d='M5.5 10.25V8a3 3 0 0 1 3-3h7a3 3 0 0 1 3 3v2.25'/><path d='M5.5 18.5v2M18.5 18.5v2'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 11.75v2.75h11v-2.75' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 10a2 2 0 0 1 2 2v2.5h11V12a2 2 0 0 1 4 0v4.5a2 2 0 0 1-2 2h-15a2 2 0 0 1-2-2V12a2 2 0 0 1 2-2z'/><path d='M5.5 12V8a3 3 0 0 1 3-3h7a3 3 0 0 1 3 3v4z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 18.5v2M18.5 18.5v2'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.5 10a2 2 0 0 1 2 2v2.5h11V12a2 2 0 0 1 4 0v4.5a2 2 0 0 1-2 2h-15a2 2 0 0 1-2-2V12a2 2 0 0 1 2-2z'/><path d='M5.5 12V8a3 3 0 0 1 3-3h7a3 3 0 0 1 3 3v4z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 10a2 2 0 0 1 2 2v2.5h11V12a2 2 0 0 1 4 0v4.5a2 2 0 0 1-2 2h-15a2 2 0 0 1-2-2V12a2 2 0 0 1 2-2z'/><path d='M5.5 10.25V8a3 3 0 0 1 3-3h7a3 3 0 0 1 3 3v2.25'/><path d='M5.5 18.5v2M18.5 18.5v2'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
