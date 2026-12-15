<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.14 3.62h9.71v5.1a4.86 4.86 0 0 1 -9.71 0z'/><rect x='7.87' y='16.98' width='8.26' height='3.4' rx='1.46'/><path d='M7.14 5.57H5.44a1.94 1.94 0 0 0 0 3.89H7.34M16.86 5.57h1.7a1.94 1.94 0 0 1 0 3.89H16.66M12 13.58v3.4'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M7.14 3.62h9.71v5.1a4.86 4.86 0 0 1 -9.71 0z'/><rect x='7.87' y='16.98' width='8.26' height='3.4' rx='1.46'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.81 6.54v2.19' stroke-width='1.75'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.14 3.62h9.71v5.1a4.86 4.86 0 0 1 -9.71 0z'/><rect x='7.87' y='16.98' width='8.26' height='3.4' rx='1.46'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.14 5.57H5.44a1.94 1.94 0 0 0 0 3.89H7.34M16.86 5.57h1.7a1.94 1.94 0 0 1 0 3.89H16.66M12 13.58v3.4'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.14 3.62h9.71v5.1a4.86 4.86 0 0 1 -9.71 0z'/><rect x='7.87' y='16.98' width='8.26' height='3.4' rx='1.46'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.14 3.62h9.71v5.1a4.86 4.86 0 0 1 -9.71 0z'/><rect x='7.87' y='16.98' width='8.26' height='3.4' rx='1.46'/><path d='M7.14 5.57H5.44a1.94 1.94 0 0 0 0 3.89H7.34M16.86 5.57h1.7a1.94 1.94 0 0 1 0 3.89H16.66M12 13.58v3.4'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
