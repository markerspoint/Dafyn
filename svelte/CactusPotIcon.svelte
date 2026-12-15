<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.93 14.53V12.46H7.86A2.3 2.3 0 0 1 5.57 10.16V8.32a1.15 1.15 0 0 1 2.3 0v1.84h2.07V5.57a2.07 2.07 0 0 1 4.14 0V8.78h2.07v-1.84a1.15 1.15 0 0 1 2.3 0v1.84A2.3 2.3 0 0 1 16.14 11.08H14.07V14.53'/><path d='M6.95 14.53h10.11l-1.06 4.78a1.61 1.61 0 0 1 -1.56 1.19h-4.87a1.61 1.61 0 0 1 -1.56 -1.19z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.93 14.53h4.14' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.93 14.53V12.46H7.86A2.3 2.3 0 0 1 5.57 10.16V8.32a1.15 1.15 0 0 1 2.3 0v1.84h2.07V5.57a2.07 2.07 0 0 1 4.14 0V8.78h2.07v-1.84a1.15 1.15 0 0 1 2.3 0v1.84A2.3 2.3 0 0 1 16.14 11.08H14.07V14.53z'/><path d='M6.95 14.53h10.11l-1.06 4.78a1.61 1.61 0 0 1 -1.56 1.19h-4.87a1.61 1.61 0 0 1 -1.56 -1.19z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M9.93 14.53V12.46H7.86A2.3 2.3 0 0 1 5.57 10.16V8.32a1.15 1.15 0 0 1 2.3 0v1.84h2.07V5.57a2.07 2.07 0 0 1 4.14 0V8.78h2.07v-1.84a1.15 1.15 0 0 1 2.3 0v1.84A2.3 2.3 0 0 1 16.14 11.08H14.07V14.53z'/><path d='M6.95 14.53h10.11l-1.06 4.78a1.61 1.61 0 0 1 -1.56 1.19h-4.87a1.61 1.61 0 0 1 -1.56 -1.19z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.93 14.53V12.46H7.86A2.3 2.3 0 0 1 5.57 10.16V8.32a1.15 1.15 0 0 1 2.3 0v1.84h2.07V5.57a2.07 2.07 0 0 1 4.14 0V8.78h2.07v-1.84a1.15 1.15 0 0 1 2.3 0v1.84A2.3 2.3 0 0 1 16.14 11.08H14.07V14.53'/><path d='M6.95 14.53h10.11l-1.06 4.78a1.61 1.61 0 0 1 -1.56 1.19h-4.87a1.61 1.61 0 0 1 -1.56 -1.19z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
