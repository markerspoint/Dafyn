<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='7.8' width='15.5' height='11.19' rx='3.01'/><path d='M6.4 7.8V5.86a0.86 0.86 0 0 1 0.86 -0.86H8.56a0.86 0.86 0 0 1 0.86 0.86v1.94M14.58 7.8V5.86a0.86 0.86 0 0 1 0.86 -0.86h1.29a0.86 0.86 0 0 1 0.86 0.86v1.94'/><path d='M7.26 13.4h3.01M8.77 11.89v3.01M13.72 13.4h3.01'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.26 13.4h3.01M8.77 11.89v3.01M13.72 13.4h3.01'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='7.8' width='15.5' height='11.19' rx='3.01'/><rect x='6.4' y='5' width='3.01' height='3.01' rx='0.86'/><rect x='14.58' y='5' width='3.01' height='3.01' rx='0.86'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.25' y='7.8' width='15.5' height='11.19' rx='3.01'/><rect x='6.4' y='5' width='3.01' height='3.01' rx='0.86'/><rect x='14.58' y='5' width='3.01' height='3.01' rx='0.86'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='7.8' width='15.5' height='11.19' rx='3.01'/><path d='M6.4 7.8V5.86a0.86 0.86 0 0 1 0.86 -0.86H8.56a0.86 0.86 0 0 1 0.86 0.86v1.94M14.58 7.8V5.86a0.86 0.86 0 0 1 0.86 -0.86h1.29a0.86 0.86 0 0 1 0.86 0.86v1.94'/><path d='M7.26 13.4h3.01M8.77 11.89v3.01M13.72 13.4h3.01'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
