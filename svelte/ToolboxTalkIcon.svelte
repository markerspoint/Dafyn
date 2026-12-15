<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.28 3.86h9.44a3.78 3.78 0 0 1 3.78 3.78v5.67a3.78 3.78 0 0 1 -3.78 3.78h-5.19l-3.78 3.07V17.08H7.28a3.78 3.78 0 0 1 -3.78 -3.78v-5.67a3.78 3.78 0 0 1 3.78 -3.78z'/><path d='M8.93 12.83v-0.94a3.07 3.07 0 0 1 6.14 0v0.94'/><path d='M7.75 13.07h8.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.93 12.83v-0.94a3.07 3.07 0 0 1 6.14 0v0.94z' fill='black' stroke-width='1.6'/><path d='M7.75 13.07h8.5' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.28 3.86h9.44a3.78 3.78 0 0 1 3.78 3.78v5.67a3.78 3.78 0 0 1 -3.78 3.78h-5.19l-3.78 3.07V17.08H7.28a3.78 3.78 0 0 1 -3.78 -3.78v-5.67a3.78 3.78 0 0 1 3.78 -3.78z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.28 3.86h9.44a3.78 3.78 0 0 1 3.78 3.78v5.67a3.78 3.78 0 0 1 -3.78 3.78h-5.19l-3.78 3.07V17.08H7.28a3.78 3.78 0 0 1 -3.78 -3.78v-5.67a3.78 3.78 0 0 1 3.78 -3.78z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.28 3.86h9.44a3.78 3.78 0 0 1 3.78 3.78v5.67a3.78 3.78 0 0 1 -3.78 3.78h-5.19l-3.78 3.07V17.08H7.28a3.78 3.78 0 0 1 -3.78 -3.78v-5.67a3.78 3.78 0 0 1 3.78 -3.78z'/><path d='M8.93 12.83v-0.94a3.07 3.07 0 0 1 6.14 0v0.94'/><path d='M7.75 13.07h8.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
