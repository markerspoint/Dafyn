<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.78 3.5v5.17L5 17.2a2.27 2.27 0 0 0 1.97 3.3h10.05a2.27 2.27 0 0 0 1.97 -3.3L14.22 8.68V3.5z'/><path d='M8.06 3.5h7.88'/><path d='M7.32 14.34h9.36'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M9.78 3.5v5.17L5 17.2a2.27 2.27 0 0 0 1.97 3.3h10.05a2.27 2.27 0 0 0 1.97 -3.3L14.22 8.68V3.5z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.07 14.34h9.86' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.78 3.5v5.17L5 17.2a2.27 2.27 0 0 0 1.97 3.3h10.05a2.27 2.27 0 0 0 1.97 -3.3L14.22 8.68V3.5z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.06 3.5h7.88'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M9.78 3.5v5.17L5 17.2a2.27 2.27 0 0 0 1.97 3.3h10.05a2.27 2.27 0 0 0 1.97 -3.3L14.22 8.68V3.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.78 3.5v5.17L5 17.2a2.27 2.27 0 0 0 1.97 3.3h10.05a2.27 2.27 0 0 0 1.97 -3.3L14.22 8.68V3.5z'/><path d='M8.06 3.5h7.88'/><path d='M7.32 14.34h9.36'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
