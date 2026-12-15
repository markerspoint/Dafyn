<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.25 9h17.5a8.75 7.25 0 0 1-17.5 0z'/><path d='M7.75 15 6 21M16.25 15l1.75 6M12 16.25V21'/><path d='M9 2.5c-.75.75-.75 1.25 0 2s.75 1.25 0 2M15 2.5c-.75.75-.75 1.25 0 2s.75 1.25 0 2'/><path d='M7.5 12h9'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 12h9' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.25 9h17.5a8.75 7.25 0 0 1-17.5 0z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.75 15 6 21M16.25 15l1.75 6M12 16.25V21'/><path d='M9 2.5c-.75.75-.75 1.25 0 2s.75 1.25 0 2M15 2.5c-.75.75-.75 1.25 0 2s.75 1.25 0 2'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.25 9h17.5a8.75 7.25 0 0 1-17.5 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.25 9h17.5a8.75 7.25 0 0 1-17.5 0z'/><path d='M7.75 15 6 21M16.25 15l1.75 6M12 16.25V21'/><path d='M9 2.5c-.75.75-.75 1.25 0 2s.75 1.25 0 2M15 2.5c-.75.75-.75 1.25 0 2s.75 1.25 0 2'/><path d='M7.5 12h9'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
