<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.67 5.68v4.95c0 0.58 0.24 1.16 0.63 1.55l7.67 7.67a2.18 2.18 0 0 0 3.11 0l4.61 -4.61a2.18 2.18 0 0 0 0 -3.11l-7.67 -7.67A2.18 2.18 0 0 0 10.56 3.5H5.85A2.18 2.18 0 0 0 3.67 5.68z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><circle cx='7.8' cy='7.63' r='1.46'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M3.67 5.68v4.95c0 0.58 0.24 1.16 0.63 1.55l7.67 7.67a2.18 2.18 0 0 0 3.11 0l4.61 -4.61a2.18 2.18 0 0 0 0 -3.11l-7.67 -7.67A2.18 2.18 0 0 0 10.56 3.5H5.85A2.18 2.18 0 0 0 3.67 5.68z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7.8' cy='7.63' r='1.46' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.67 5.68v4.95c0 0.58 0.24 1.16 0.63 1.55l7.67 7.67a2.18 2.18 0 0 0 3.11 0l4.61 -4.61a2.18 2.18 0 0 0 0 -3.11l-7.67 -7.67A2.18 2.18 0 0 0 10.56 3.5H5.85A2.18 2.18 0 0 0 3.67 5.68z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.67 5.68v4.95c0 0.58 0.24 1.16 0.63 1.55l7.67 7.67a2.18 2.18 0 0 0 3.11 0l4.61 -4.61a2.18 2.18 0 0 0 0 -3.11l-7.67 -7.67A2.18 2.18 0 0 0 10.56 3.5H5.85A2.18 2.18 0 0 0 3.67 5.68z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.67 5.68v4.95c0 0.58 0.24 1.16 0.63 1.55l7.67 7.67a2.18 2.18 0 0 0 3.11 0l4.61 -4.61a2.18 2.18 0 0 0 0 -3.11l-7.67 -7.67A2.18 2.18 0 0 0 10.56 3.5H5.85A2.18 2.18 0 0 0 3.67 5.68z'/><circle cx='7.8' cy='7.63' r='1.46'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
