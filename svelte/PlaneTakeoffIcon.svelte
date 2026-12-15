<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.03 4.9h0.95a0.86 0.86 0 0 1 0.73 0.39L8.9 8.34h9.03a2.15 2.15 0 0 1 0 4.3H7.91a1.72 1.72 0 0 1 -1.63 -1.2L4.38 5.98a0.86 0.86 0 0 1 0.64 -1.07z' transform='rotate(-18 12.55 9.63)'/><path d='M10.62 12.64 9.11 15.86h1.93l3.44 -3.22' transform='rotate(-18 12.55 9.63)'/><path d='M4.6 17.37h15.91'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.11 12.64h5.16' transform='rotate(-18 12.55 9.63)' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.03 4.9h0.95a0.86 0.86 0 0 1 0.73 0.39L8.9 8.34h9.03a2.15 2.15 0 0 1 0 4.3H7.91a1.72 1.72 0 0 1 -1.63 -1.2L4.38 5.98a0.86 0.86 0 0 1 0.64 -1.07z' transform='rotate(-18 12.55 9.63)'/><path d='M10.62 12.64 9.11 15.86h1.93l3.44 -3.22z' transform='rotate(-18 12.55 9.63)'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.6 17.37h15.91'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.03 4.9h0.95a0.86 0.86 0 0 1 0.73 0.39L8.9 8.34h9.03a2.15 2.15 0 0 1 0 4.3H7.91a1.72 1.72 0 0 1 -1.63 -1.2L4.38 5.98a0.86 0.86 0 0 1 0.64 -1.07z' transform='rotate(-18 12.55 9.63)'/><path d='M10.62 12.64 9.11 15.86h1.93l3.44 -3.22z' transform='rotate(-18 12.55 9.63)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.03 4.9h0.95a0.86 0.86 0 0 1 0.73 0.39L8.9 8.34h9.03a2.15 2.15 0 0 1 0 4.3H7.91a1.72 1.72 0 0 1 -1.63 -1.2L4.38 5.98a0.86 0.86 0 0 1 0.64 -1.07z' transform='rotate(-18 12.55 9.63)'/><path d='M10.62 12.64 9.11 15.86h1.93l3.44 -3.22' transform='rotate(-18 12.55 9.63)'/><path d='M4.6 17.37h15.91'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
