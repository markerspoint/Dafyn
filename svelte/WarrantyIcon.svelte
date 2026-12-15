<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.15 3.05a2.5 2.5 0 0 1 1.7 0l5.3 1.95c.8.3 1.35 1.05 1.35 1.9v4.6c0 4.65-3.1 8.2-7.5 9.75-4.4-1.55-7.5-5.1-7.5-9.75V6.9c0-.85.55-1.6 1.35-1.9z'/><path d='M8.75 12l2.25 2.25 4.25-4.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.75 12l2.25 2.25 4.25-4.5' stroke-width='2'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.15 3.05a2.5 2.5 0 0 1 1.7 0l5.3 1.95c.8.3 1.35 1.05 1.35 1.9v4.6c0 4.65-3.1 8.2-7.5 9.75-4.4-1.55-7.5-5.1-7.5-9.75V6.9c0-.85.55-1.6 1.35-1.9z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M11.15 3.05a2.5 2.5 0 0 1 1.7 0l5.3 1.95c.8.3 1.35 1.05 1.35 1.9v4.6c0 4.65-3.1 8.2-7.5 9.75-4.4-1.55-7.5-5.1-7.5-9.75V6.9c0-.85.55-1.6 1.35-1.9z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.15 3.05a2.5 2.5 0 0 1 1.7 0l5.3 1.95c.8.3 1.35 1.05 1.35 1.9v4.6c0 4.65-3.1 8.2-7.5 9.75-4.4-1.55-7.5-5.1-7.5-9.75V6.9c0-.85.55-1.6 1.35-1.9z'/><path d='M8.75 12l2.25 2.25 4.25-4.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
