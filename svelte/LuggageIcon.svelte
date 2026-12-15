<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.49' y='7.18' width='11.03' height='11.03' rx='3.22'/><path d='M10.16 7.18V4.42a0.92 0.92 0 0 1 0.92 -0.92h1.84a0.92 0.92 0 0 1 0.92 0.92v2.76'/><path d='M10.16 10.39v4.59M13.84 10.39v4.59'/><circle cx='9.24' cy='19.58' r='0.92'/><circle cx='14.76' cy='19.58' r='0.92'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.16 10.39v4.59M13.84 10.39v4.59' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.49' y='7.18' width='11.03' height='11.03' rx='3.22'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.24' cy='19.58' r='0.92'/><circle cx='14.76' cy='19.58' r='0.92'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.16 7.18V4.42a0.92 0.92 0 0 1 0.92 -0.92h1.84a0.92 0.92 0 0 1 0.92 0.92v2.76'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='6.49' y='7.18' width='11.03' height='11.03' rx='3.22'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.49' y='7.18' width='11.03' height='11.03' rx='3.22'/><path d='M10.16 7.18V4.42a0.92 0.92 0 0 1 0.92 -0.92h1.84a0.92 0.92 0 0 1 0.92 0.92v2.76'/><path d='M10.16 10.39v4.59M13.84 10.39v4.59'/><circle cx='9.24' cy='19.58' r='0.92'/><circle cx='14.76' cy='19.58' r='0.92'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
