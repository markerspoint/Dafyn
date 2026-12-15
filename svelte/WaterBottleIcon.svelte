<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.5 6.25h5v1c0 .9.6 1.5 1.4 2a3.5 3.5 0 0 1 1.6 3V18a2.5 2.5 0 0 1-2.5 2.5H9A2.5 2.5 0 0 1 6.5 18v-5.75a3.5 3.5 0 0 1 1.6-3c.8-.5 1.4-1.1 1.4-2z'/><rect x='9' y='2.75' width='6' height='2.5' rx='1'/><path d='M8.5 14.5c1.2.8 2.3.8 3.5 0s2.3-.8 3.5 0'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 5.75h9' stroke-width='1.4'/><path d='M8.5 14.5c1.2.8 2.3.8 3.5 0s2.3-.8 3.5 0' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.5 6.25h5v1c0 .9.6 1.5 1.4 2a3.5 3.5 0 0 1 1.6 3V18a2.5 2.5 0 0 1-2.5 2.5H9A2.5 2.5 0 0 1 6.5 18v-5.75a3.5 3.5 0 0 1 1.6-3c.8-.5 1.4-1.1 1.4-2z'/><rect x='9' y='2.75' width='6' height='2.5' rx='1'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M9.5 6.25h5v1c0 .9.6 1.5 1.4 2a3.5 3.5 0 0 1 1.6 3V18a2.5 2.5 0 0 1-2.5 2.5H9A2.5 2.5 0 0 1 6.5 18v-5.75a3.5 3.5 0 0 1 1.6-3c.8-.5 1.4-1.1 1.4-2z'/><rect x='9' y='2.75' width='6' height='2.5' rx='1'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.5 6.25h5v1c0 .9.6 1.5 1.4 2a3.5 3.5 0 0 1 1.6 3V18a2.5 2.5 0 0 1-2.5 2.5H9A2.5 2.5 0 0 1 6.5 18v-5.75a3.5 3.5 0 0 1 1.6-3c.8-.5 1.4-1.1 1.4-2z'/><rect x='9' y='2.75' width='6' height='2.5' rx='1'/><path d='M8.5 14.5c1.2.8 2.3.8 3.5 0s2.3-.8 3.5 0'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
