<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.75 4.75h9.5a2 2 0 0 1 1.45.6l2.15 2.2a1.25 1.25 0 0 1 0 1.8l-2.15 2.2a2 2 0 0 1-1.45.6h-9.5a2 2 0 0 1-2-2v-3.4a2 2 0 0 1 2-2z'/><path d='M10.5 12.15v8.35M10.5 2.75v2M7 20.5h7'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 8.45h6.25' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.75 4.75h9.5a2 2 0 0 1 1.45.6l2.15 2.2a1.25 1.25 0 0 1 0 1.8l-2.15 2.2a2 2 0 0 1-1.45.6h-9.5a2 2 0 0 1-2-2v-3.4a2 2 0 0 1 2-2z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.5 12.15v8.35M10.5 2.75v2M7 20.5h7'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.75 4.75h9.5a2 2 0 0 1 1.45.6l2.15 2.2a1.25 1.25 0 0 1 0 1.8l-2.15 2.2a2 2 0 0 1-1.45.6h-9.5a2 2 0 0 1-2-2v-3.4a2 2 0 0 1 2-2z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.75 4.75h9.5a2 2 0 0 1 1.45.6l2.15 2.2a1.25 1.25 0 0 1 0 1.8l-2.15 2.2a2 2 0 0 1-1.45.6h-9.5a2 2 0 0 1-2-2v-3.4a2 2 0 0 1 2-2z'/><path d='M10.5 12.15v8.35M10.5 2.75v2M7 20.5h7'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
