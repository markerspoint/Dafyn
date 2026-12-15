<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 13c5 2 10.75-.5 12.75-6.5.4-1.2 1.4-1.75 2.6-1.5.9 5.5-1.6 11-6.85 13-3.25 1.25-6.75.75-9.25-1.25-1-.8-.5-4.25.75-3.75z'/><path d='M19.6 5l.4-1.75'/><path d='M7 16.25c3.5.75 7.5-.75 9.75-4.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 16.25c3.5.75 7.5-.75 9.75-4.25' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 13c5 2 10.75-.5 12.75-6.5.4-1.2 1.4-1.75 2.6-1.5.9 5.5-1.6 11-6.85 13-3.25 1.25-6.75.75-9.25-1.25-1-.8-.5-4.25.75-3.75z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.6 5l.4-1.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.25 13c5 2 10.75-.5 12.75-6.5.4-1.2 1.4-1.75 2.6-1.5.9 5.5-1.6 11-6.85 13-3.25 1.25-6.75.75-9.25-1.25-1-.8-.5-4.25.75-3.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 13c5 2 10.75-.5 12.75-6.5.4-1.2 1.4-1.75 2.6-1.5.9 5.5-1.6 11-6.85 13-3.25 1.25-6.75.75-9.25-1.25-1-.8-.5-4.25.75-3.75z'/><path d='M19.6 5l.4-1.75'/><path d='M7 16.25c3.5.75 7.5-.75 9.75-4.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
