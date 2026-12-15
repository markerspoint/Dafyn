<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.75 7.75V6.5a3 3 0 0 1 3-3h2.1a2 2 0 0 1 1.45.62l1.2 1.38h3.75a3 3 0 0 1 3 3v5.25a3 3 0 0 1-3 3h-.5'/><path d='M2.75 10.75a3 3 0 0 1 3-3h2.1a2 2 0 0 1 1.45.62l1.2 1.38h4.25a3 3 0 0 1 3 3v4.75a3 3 0 0 1-3 3h-9a3 3 0 0 1-3-3z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.25 6.25h2.6a3.25 3.25 0 0 1 2.35 1l1.35 1.5h4.4a4.75 4.75 0 0 1 4.75 4.75v4.5' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.75 7.75V6.5a3 3 0 0 1 3-3h2.1a2 2 0 0 1 1.45.62l1.2 1.38h3.75a3 3 0 0 1 3 3v5.25a3 3 0 0 1-3 3h-.5V12.75a3 3 0 0 0-3-3h-4.25l-1.2-1.38a2 2 0 0 0-1.45-.62H6.75z'/><path d='M2.75 10.75a3 3 0 0 1 3-3h2.1a2 2 0 0 1 1.45.62l1.2 1.38h4.25a3 3 0 0 1 3 3v4.75a3 3 0 0 1-3 3h-9a3 3 0 0 1-3-3z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.75 7.75V6.5a3 3 0 0 1 3-3h2.1a2 2 0 0 1 1.45.62l1.2 1.38h3.75a3 3 0 0 1 3 3v5.25a3 3 0 0 1-3 3h-.5V12.75a3 3 0 0 0-3-3h-4.25l-1.2-1.38a2 2 0 0 0-1.45-.62H6.75z'/><path d='M2.75 10.75a3 3 0 0 1 3-3h2.1a2 2 0 0 1 1.45.62l1.2 1.38h4.25a3 3 0 0 1 3 3v4.75a3 3 0 0 1-3 3h-9a3 3 0 0 1-3-3z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.75 7.75V6.5a3 3 0 0 1 3-3h2.1a2 2 0 0 1 1.45.62l1.2 1.38h3.75a3 3 0 0 1 3 3v5.25a3 3 0 0 1-3 3h-.5'/><path d='M2.75 10.75a3 3 0 0 1 3-3h2.1a2 2 0 0 1 1.45.62l1.2 1.38h4.25a3 3 0 0 1 3 3v4.75a3 3 0 0 1-3 3h-9a3 3 0 0 1-3-3z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
