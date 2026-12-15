<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 13.02a5.67 5.89 0 0 1 11.33 0v2.95a2.72 2.72 0 0 1 -2.72 2.72h-5.89a2.72 2.72 0 0 1 -2.72 -2.72z'/><path d='M15.52 13.93h4.99v2.27a2.49 2.49 0 0 1 -2.49 2.49 2.49 2.49 0 0 1 -2.49 -2.49z'/><path d='M9.17 7.13V5.31'/><path d='M14.7 12.11 17.1 9.17h1.13'/><path d='M4.09 10.53h10.15'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.82 10.53h12.69' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 13.02a5.67 5.89 0 0 1 11.33 0v2.95a2.72 2.72 0 0 1 -2.72 2.72h-5.89a2.72 2.72 0 0 1 -2.72 -2.72z'/><path d='M15.52 13.93h4.99v2.27a2.49 2.49 0 0 1 -2.49 2.49 2.49 2.49 0 0 1 -2.49 -2.49z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.17 7.13V5.31'/><path d='M14.7 12.11 17.1 9.17h1.13'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 13.02a5.67 5.89 0 0 1 11.33 0v2.95a2.72 2.72 0 0 1 -2.72 2.72h-5.89a2.72 2.72 0 0 1 -2.72 -2.72z'/><path d='M15.52 13.93h4.99v2.27a2.49 2.49 0 0 1 -2.49 2.49 2.49 2.49 0 0 1 -2.49 -2.49z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 13.02a5.67 5.89 0 0 1 11.33 0v2.95a2.72 2.72 0 0 1 -2.72 2.72h-5.89a2.72 2.72 0 0 1 -2.72 -2.72z'/><path d='M15.52 13.93h4.99v2.27a2.49 2.49 0 0 1 -2.49 2.49 2.49 2.49 0 0 1 -2.49 -2.49z'/><path d='M9.17 7.13V5.31'/><path d='M14.7 12.11 17.1 9.17h1.13'/><path d='M4.09 10.53h10.15'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
