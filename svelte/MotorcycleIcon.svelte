<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.33' cy='14.95' r='2.83'/><circle cx='17.67' cy='14.95' r='2.83'/><path d='M8.95 10.15h6.76a1.09 1.09 0 0 1 1.05 1.39l-0.39 1.31a1.74 1.74 0 0 1 -1.66 1.22H11.13a2.18 2.18 0 0 1 -2.18 -2.18z'/><path d='M6.33 14.95 9.38 10.15h5.45M14.18 6.23h1.74l1.74 8.72'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.33' cy='14.95' r='0.87' fill='black'/><circle cx='17.67' cy='14.95' r='0.87' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.33' cy='14.95' r='2.83'/><circle cx='17.67' cy='14.95' r='2.83'/><path d='M8.95 10.15h6.76a1.09 1.09 0 0 1 1.05 1.39l-0.39 1.31a1.74 1.74 0 0 1 -1.66 1.22H11.13a2.18 2.18 0 0 1 -2.18 -2.18z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.33 14.95 9.17 10.59M14.18 6.23h1.74l1.74 8.72'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='6.33' cy='14.95' r='2.83'/><circle cx='17.67' cy='14.95' r='2.83'/><path d='M8.95 10.15h6.76a1.09 1.09 0 0 1 1.05 1.39l-0.39 1.31a1.74 1.74 0 0 1 -1.66 1.22H11.13a2.18 2.18 0 0 1 -2.18 -2.18z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.33' cy='14.95' r='2.83'/><circle cx='17.67' cy='14.95' r='2.83'/><path d='M8.95 10.15h6.76a1.09 1.09 0 0 1 1.05 1.39l-0.39 1.31a1.74 1.74 0 0 1 -1.66 1.22H11.13a2.18 2.18 0 0 1 -2.18 -2.18z'/><path d='M6.33 14.95 9.38 10.15h5.45M14.18 6.23h1.74l1.74 8.72'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
