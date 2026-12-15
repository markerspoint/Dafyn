<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 13V6.5a1.5 1.5 0 0 1 3 0V11V4.25a1.5 1.5 0 0 1 3 0V11V5.25a1.5 1.5 0 0 1 3 0V11V7.5a1.5 1.5 0 0 1 3 0v6.75a7 7 0 0 1-7 7h-.75c-2.25 0-3.75-1-5-2.5L3.6 14.6c-.7-.9-.5-2.1.4-2.7.9-.55 2-.4 2.7.45z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.25 6.5v4.5M13.25 5.25v5.75M16.25 7.25v3.75' stroke-width='1.4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 13V6.5a1.5 1.5 0 0 1 3 0V11V4.25a1.5 1.5 0 0 1 3 0V11V5.25a1.5 1.5 0 0 1 3 0V11V7.5a1.5 1.5 0 0 1 3 0v6.75a7 7 0 0 1-7 7h-.75c-2.25 0-3.75-1-5-2.5L3.6 14.6c-.7-.9-.5-2.1.4-2.7.9-.55 2-.4 2.7.45z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.25 13V6.5a1.5 1.5 0 0 1 3 0V11V4.25a1.5 1.5 0 0 1 3 0V11V5.25a1.5 1.5 0 0 1 3 0V11V7.5a1.5 1.5 0 0 1 3 0v6.75a7 7 0 0 1-7 7h-.75c-2.25 0-3.75-1-5-2.5L3.6 14.6c-.7-.9-.5-2.1.4-2.7.9-.55 2-.4 2.7.45z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 13V6.5a1.5 1.5 0 0 1 3 0V11V4.25a1.5 1.5 0 0 1 3 0V11V5.25a1.5 1.5 0 0 1 3 0V11V7.5a1.5 1.5 0 0 1 3 0v6.75a7 7 0 0 1-7 7h-.75c-2.25 0-3.75-1-5-2.5L3.6 14.6c-.7-.9-.5-2.1.4-2.7.9-.55 2-.4 2.7.45z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
