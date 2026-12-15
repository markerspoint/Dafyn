<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.5 17V9.5A2.5 2.5 0 0 1 5 7h8.5c3.6 0 6.6 2.6 7.8 6.3l.2.7a2.3 2.3 0 0 1-2.2 3z'/><path d='M6 10.5h5'/><path d='M14.5 10.5h3.5'/><path d='M3 20.5h18'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 10.5h5M14.5 10.5h3.5' stroke-width='2.2'/><path d='M2.5 14h18.5' stroke-width='1.4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.5 17V9.5A2.5 2.5 0 0 1 5 7h8.5c3.6 0 6.6 2.6 7.8 6.3l.2.7a2.3 2.3 0 0 1-2.2 3z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 20.5h18'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M2.5 17V9.5A2.5 2.5 0 0 1 5 7h8.5c3.6 0 6.6 2.6 7.8 6.3l.2.7a2.3 2.3 0 0 1-2.2 3z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.5 17V9.5A2.5 2.5 0 0 1 5 7h8.5c3.6 0 6.6 2.6 7.8 6.3l.2.7a2.3 2.3 0 0 1-2.2 3z'/><path d='M6 10.5h5'/><path d='M14.5 10.5h3.5'/><path d='M3 20.5h18'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
