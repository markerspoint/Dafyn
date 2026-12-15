<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.9 3.05a2.25 2.25 0 0 1 2.2 0l6.1 3.4a2 2 0 0 1 1.05 1.75v7.6a2 2 0 0 1-1.05 1.75l-6.1 3.4a2.25 2.25 0 0 1-2.2 0l-6.1-3.4a2 2 0 0 1-1.05-1.75V8.2A2 2 0 0 1 4.8 6.45z'/><path d='M4.25 7.25 12 11.5l7.75-4.25M12 11.5V20.5'/><path d='M8 5.1l7.75 4.3'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 7.25 12 11.5l7.75-4.25M12 11.5V20.5' stroke-width='1.6'/><path d='M8 5.1l7.75 4.3' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.9 3.05a2.25 2.25 0 0 1 2.2 0l6.1 3.4a2 2 0 0 1 1.05 1.75v7.6a2 2 0 0 1-1.05 1.75l-6.1 3.4a2.25 2.25 0 0 1-2.2 0l-6.1-3.4a2 2 0 0 1-1.05-1.75V8.2A2 2 0 0 1 4.8 6.45z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M10.9 3.05a2.25 2.25 0 0 1 2.2 0l6.1 3.4a2 2 0 0 1 1.05 1.75v7.6a2 2 0 0 1-1.05 1.75l-6.1 3.4a2.25 2.25 0 0 1-2.2 0l-6.1-3.4a2 2 0 0 1-1.05-1.75V8.2A2 2 0 0 1 4.8 6.45z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.9 3.05a2.25 2.25 0 0 1 2.2 0l6.1 3.4a2 2 0 0 1 1.05 1.75v7.6a2 2 0 0 1-1.05 1.75l-6.1 3.4a2.25 2.25 0 0 1-2.2 0l-6.1-3.4a2 2 0 0 1-1.05-1.75V8.2A2 2 0 0 1 4.8 6.45z'/><path d='M4.25 7.25 12 11.5l7.75-4.25M12 11.5V20.5'/><path d='M8 5.1l7.75 4.3'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
