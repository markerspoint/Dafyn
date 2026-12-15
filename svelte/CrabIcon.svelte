<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='12' cy='14.83' rx='5.67' ry='4.01'/><path d='M5.86 7.51 6.27 5.18A2.36 2.36 0 1 0 8.08 6.71z'/><path d='M18.14 7.51l-0.41 -2.32A2.36 2.36 0 1 1 15.92 6.71z'/><path d='M10.11 13.88v0.01M13.89 13.88v0.01'/><path d='M8.46 11.76 7.04 9.63M15.54 11.76l1.42 -2.12M6.33 14.59H3.74M6.81 17.19 4.44 18.84M17.67 14.59h2.6M17.19 17.19 19.56 18.84'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.11 13.88v0.01M13.89 13.88v0.01'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='12' cy='14.83' rx='5.67' ry='4.01'/><path d='M5.86 7.51 6.27 5.18A2.36 2.36 0 1 0 8.08 6.71z'/><path d='M18.14 7.51l-0.41 -2.32A2.36 2.36 0 1 1 15.92 6.71z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.46 11.76 7.04 9.63M15.54 11.76l1.42 -2.12M6.33 14.59H3.74M6.81 17.19 4.44 18.84M17.67 14.59h2.6M17.19 17.19 19.56 18.84'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><ellipse cx='12' cy='14.83' rx='5.67' ry='4.01'/><path d='M5.86 7.51 6.27 5.18A2.36 2.36 0 1 0 8.08 6.71z'/><path d='M18.14 7.51l-0.41 -2.32A2.36 2.36 0 1 1 15.92 6.71z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='12' cy='14.83' rx='5.67' ry='4.01'/><path d='M5.86 7.51 6.27 5.18A2.36 2.36 0 1 0 8.08 6.71z'/><path d='M18.14 7.51l-0.41 -2.32A2.36 2.36 0 1 1 15.92 6.71z'/><path d='M10.11 13.88v0.01M13.89 13.88v0.01'/><path d='M8.46 11.76 7.04 9.63M15.54 11.76l1.42 -2.12M6.33 14.59H3.74M6.81 17.19 4.44 18.84M17.67 14.59h2.6M17.19 17.19 19.56 18.84'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
