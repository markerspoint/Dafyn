<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 12.97a4.37 4.37 0 0 1 4.37 -4.37h8.26a4.37 4.37 0 0 1 4.37 4.37v3.4a3.89 3.89 0 0 1 -3.89 3.89h-9.23a3.89 3.89 0 0 1 -3.89 -3.89z'/><path d='M7.63 8.6V5.93a2.19 2.19 0 0 1 2.19 -2.19h4.37a2.19 2.19 0 0 1 2.19 2.19V8.6z'/><path d='M16.61 12.49v2.91'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.2 8.6h13.6' stroke-width='1.5'/><path d='M16.61 12.49v2.91' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 12.97a4.37 4.37 0 0 1 4.37 -4.37h8.26a4.37 4.37 0 0 1 4.37 4.37v3.4a3.89 3.89 0 0 1 -3.89 3.89h-9.23a3.89 3.89 0 0 1 -3.89 -3.89z'/><path d='M7.63 8.6V5.93a2.19 2.19 0 0 1 2.19 -2.19h4.37a2.19 2.19 0 0 1 2.19 2.19V8.6z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 12.97a4.37 4.37 0 0 1 4.37 -4.37h8.26a4.37 4.37 0 0 1 4.37 4.37v3.4a3.89 3.89 0 0 1 -3.89 3.89h-9.23a3.89 3.89 0 0 1 -3.89 -3.89z'/><path d='M7.63 8.6V5.93a2.19 2.19 0 0 1 2.19 -2.19h4.37a2.19 2.19 0 0 1 2.19 2.19V8.6z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 12.97a4.37 4.37 0 0 1 4.37 -4.37h8.26a4.37 4.37 0 0 1 4.37 4.37v3.4a3.89 3.89 0 0 1 -3.89 3.89h-9.23a3.89 3.89 0 0 1 -3.89 -3.89z'/><path d='M7.63 8.6V5.93a2.19 2.19 0 0 1 2.19 -2.19h4.37a2.19 2.19 0 0 1 2.19 2.19V8.6z'/><path d='M16.61 12.49v2.91'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
