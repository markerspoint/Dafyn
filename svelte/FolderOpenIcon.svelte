<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.25 17V8a3.5 3.5 0 0 1 3.5-3.5h2.4a2 2 0 0 1 1.5.68l1.35 1.57h4.75a3.25 3.25 0 0 1 3.25 3.25v.5'/><path d='M5.4 11.9a2.25 2.25 0 0 1 2.15-1.65h12.1a1.75 1.75 0 0 1 1.68 2.22l-1.6 5.6a2.5 2.5 0 0 1-2.4 1.83H5.75a2.25 2.25 0 0 1-2.17-2.84z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.3 8.75a3.75 3.75 0 0 0-3.4 2.75l-1.55 5.7' stroke-width='1.5'/><path d='M5.4 11.9a2.25 2.25 0 0 1 2.15-1.65h12.1' stroke-width='3.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.25 17V8a3.5 3.5 0 0 1 3.5-3.5h2.4a2 2 0 0 1 1.5.68l1.35 1.57h4.75a3.25 3.25 0 0 1 3.25 3.25v.5H7.55a2.25 2.25 0 0 0-2.15 1.65L3.6 17z'/><path d='M5.4 11.9a2.25 2.25 0 0 1 2.15-1.65h12.1a1.75 1.75 0 0 1 1.68 2.22l-1.6 5.6a2.5 2.5 0 0 1-2.4 1.83H5.75a2.25 2.25 0 0 1-2.17-2.84z'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.4 11.9a2.25 2.25 0 0 1 2.15-1.65h12.1a1.75 1.75 0 0 1 1.68 2.22l-1.6 5.6a2.5 2.5 0 0 1-2.4 1.83H5.75a2.25 2.25 0 0 1-2.17-2.84z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><path d='M3.25 17V8a3.5 3.5 0 0 1 3.5-3.5h2.4a2 2 0 0 1 1.5.68l1.35 1.57h4.75a3.25 3.25 0 0 1 3.25 3.25v.5H7.55a2.25 2.25 0 0 0-2.15 1.65L3.6 17z'/><path d='M5.4 11.9a2.25 2.25 0 0 1 2.15-1.65h12.1a1.75 1.75 0 0 1 1.68 2.22l-1.6 5.6a2.5 2.5 0 0 1-2.4 1.83H5.75a2.25 2.25 0 0 1-2.17-2.84z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.25 17V8a3.5 3.5 0 0 1 3.5-3.5h2.4a2 2 0 0 1 1.5.68l1.35 1.57h4.75a3.25 3.25 0 0 1 3.25 3.25v.5'/><path d='M5.4 11.9a2.25 2.25 0 0 1 2.15-1.65h12.1a1.75 1.75 0 0 1 1.68 2.22l-1.6 5.6a2.5 2.5 0 0 1-2.4 1.83H5.75a2.25 2.25 0 0 1-2.17-2.84z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
