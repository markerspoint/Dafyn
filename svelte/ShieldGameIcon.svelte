<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.2 2.95a2.5 2.5 0 0 1 1.6 0l5.25 1.85A2 2 0 0 1 19.4 6.7v4.55c0 4.5-3 7.9-6.9 9.85a1.2 1.2 0 0 1-1 0c-3.9-1.95-6.9-5.35-6.9-9.85V6.7a2 2 0 0 1 1.35-1.9z'/><path d='M12 7v9M8.75 10.5h6.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 7v9M8.75 10.5h6.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.2 2.95a2.5 2.5 0 0 1 1.6 0l5.25 1.85A2 2 0 0 1 19.4 6.7v4.55c0 4.5-3 7.9-6.9 9.85a1.2 1.2 0 0 1-1 0c-3.9-1.95-6.9-5.35-6.9-9.85V6.7a2 2 0 0 1 1.35-1.9z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M11.2 2.95a2.5 2.5 0 0 1 1.6 0l5.25 1.85A2 2 0 0 1 19.4 6.7v4.55c0 4.5-3 7.9-6.9 9.85a1.2 1.2 0 0 1-1 0c-3.9-1.95-6.9-5.35-6.9-9.85V6.7a2 2 0 0 1 1.35-1.9z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.2 2.95a2.5 2.5 0 0 1 1.6 0l5.25 1.85A2 2 0 0 1 19.4 6.7v4.55c0 4.5-3 7.9-6.9 9.85a1.2 1.2 0 0 1-1 0c-3.9-1.95-6.9-5.35-6.9-9.85V6.7a2 2 0 0 1 1.35-1.9z'/><path d='M12 7v9M8.75 10.5h6.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
