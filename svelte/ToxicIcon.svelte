<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.75 6h4.5v1.25l2.6 2.35c.55.5.9 1.2.9 1.95v7.2a2.5 2.5 0 0 1-2.5 2.5h-6.5a2.5 2.5 0 0 1-2.5-2.5v-7.2c0-.75.35-1.45.9-1.95l2.6-2.35z'/><rect x='9' y='2.75' width='6' height='3.25' rx='1.25'/><path d='M10 12.75l4 4M14 12.75l-4 4'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10 12.75l4 4M14 12.75l-4 4' stroke-width='2'/><path d='M8.5 6h7' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.75 6h4.5v1.25l2.6 2.35c.55.5.9 1.2.9 1.95v7.2a2.5 2.5 0 0 1-2.5 2.5h-6.5a2.5 2.5 0 0 1-2.5-2.5v-7.2c0-.75.35-1.45.9-1.95l2.6-2.35z'/><rect x='9' y='2.75' width='6' height='3.25' rx='1.25'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M9.75 6h4.5v1.25l2.6 2.35c.55.5.9 1.2.9 1.95v7.2a2.5 2.5 0 0 1-2.5 2.5h-6.5a2.5 2.5 0 0 1-2.5-2.5v-7.2c0-.75.35-1.45.9-1.95l2.6-2.35z'/><rect x='9' y='2.75' width='6' height='3.25' rx='1.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.75 6h4.5v1.25l2.6 2.35c.55.5.9 1.2.9 1.95v7.2a2.5 2.5 0 0 1-2.5 2.5h-6.5a2.5 2.5 0 0 1-2.5-2.5v-7.2c0-.75.35-1.45.9-1.95l2.6-2.35z'/><rect x='9' y='2.75' width='6' height='3.25' rx='1.25'/><path d='M10 12.75l4 4M14 12.75l-4 4'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
