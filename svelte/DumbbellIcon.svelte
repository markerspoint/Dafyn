<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.74' y='6.18' width='3.58' height='11.63' rx='1.79'/><rect x='14.68' y='6.18' width='3.58' height='11.63' rx='1.79'/><path d='M5.74 8.64h-0.67A1.57 1.57 0 0 0 3.5 10.21v3.58a1.57 1.57 0 0 0 1.57 1.57H5.74M18.26 8.64h0.67A1.57 1.57 0 0 1 20.5 10.21v3.58a1.57 1.57 0 0 1 -1.57 1.57H18.26'/><path d='M9.32 12h5.37'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.74 8.87v6.26M18.26 8.87v6.26' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.74' y='6.18' width='3.58' height='11.63' rx='1.79'/><rect x='14.68' y='6.18' width='3.58' height='11.63' rx='1.79'/><rect x='3.5' y='8.64' width='4.47' height='6.71' rx='1.57'/><rect x='16.03' y='8.64' width='4.47' height='6.71' rx='1.57'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.32 12h5.37'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='5.74' y='6.18' width='3.58' height='11.63' rx='1.79'/><rect x='14.68' y='6.18' width='3.58' height='11.63' rx='1.79'/><rect x='3.5' y='8.64' width='4.47' height='6.71' rx='1.57'/><rect x='16.03' y='8.64' width='4.47' height='6.71' rx='1.57'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.74' y='6.18' width='3.58' height='11.63' rx='1.79'/><rect x='14.68' y='6.18' width='3.58' height='11.63' rx='1.79'/><path d='M5.74 8.64h-0.67A1.57 1.57 0 0 0 3.5 10.21v3.58a1.57 1.57 0 0 0 1.57 1.57H5.74M18.26 8.64h0.67A1.57 1.57 0 0 1 20.5 10.21v3.58a1.57 1.57 0 0 1 -1.57 1.57H18.26'/><path d='M9.32 12h5.37'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
