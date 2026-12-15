<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.88 19.49 10.33 5.54a1.88 1.88 0 0 1 3.35 0L21.12 19.49z'/><path d='M7.66 10.62l2.07 1.73 2.27 -1.73 2.27 1.73 2.07 -1.73'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M3.5 18.98 10.44 5.98a1.75 1.75 0 0 1 3.12 0L20.5 18.98z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.96 10.71l1.93 1.61 2.11 -1.61 2.11 1.61 1.93 -1.61' stroke-width='1'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 18.98 10.44 5.98a1.75 1.75 0 0 1 3.12 0L20.5 18.98z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M2.88 19.49 10.33 5.54a1.88 1.88 0 0 1 3.35 0L21.12 19.49z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.88 19.49 10.33 5.54a1.88 1.88 0 0 1 3.35 0L21.12 19.49z'/><path d='M7.66 10.62l2.07 1.73 2.27 -1.73 2.27 1.73 2.07 -1.73'/></g>", "color": "<g fill=\"#bae6fd\" stroke=\"none\"><path d='M3.5 18.98 10.44 5.98a1.75 1.75 0 0 1 3.12 0L20.5 18.98z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.96 10.71l1.93 1.61 2.11 -1.61 2.11 1.61 1.93 -1.61' stroke-width='1'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"#0ea5e9\" stroke=\"#0ea5e9\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 18.98 10.44 5.98a1.75 1.75 0 0 1 3.12 0L20.5 18.98z'/></g></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
