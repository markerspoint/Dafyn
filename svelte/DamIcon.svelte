<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.23 3.79L13.16 3.79Q14.37 3.79 14.82 4.91L20.36 18.87Q20.89 20.21 19.44 20.21L11.47 20.21Q10.03 20.21 10.03 18.76L10.03 5Q10.03 3.79 11.23 3.79z'/><path d='M3.5 8.62c1.06 0 1.06 -0.97 2.13 -0.97s1.06 0.97 2.13 0.97M3.5 12.97c1.06 0 1.06 -0.97 2.13 -0.97s1.06 0.97 2.13 0.97M3.5 17.31c1.06 0 1.06 -0.97 2.13 -0.97s1.06 0.97 2.13 0.97'/><path d='M12.68 8.14v8.21'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.68 8.14v8.21'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.23 3.79L13.16 3.79Q14.37 3.79 14.82 4.91L20.36 18.87Q20.89 20.21 19.44 20.21L11.47 20.21Q10.03 20.21 10.03 18.76L10.03 5Q10.03 3.79 11.23 3.79z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8.62c1.06 0 1.06 -0.97 2.13 -0.97s1.06 0.97 2.13 0.97M3.5 12.97c1.06 0 1.06 -0.97 2.13 -0.97s1.06 0.97 2.13 0.97M3.5 17.31c1.06 0 1.06 -0.97 2.13 -0.97s1.06 0.97 2.13 0.97'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M11.23 3.79L13.16 3.79Q14.37 3.79 14.82 4.91L20.36 18.87Q20.89 20.21 19.44 20.21L11.47 20.21Q10.03 20.21 10.03 18.76L10.03 5Q10.03 3.79 11.23 3.79z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.23 3.79L13.16 3.79Q14.37 3.79 14.82 4.91L20.36 18.87Q20.89 20.21 19.44 20.21L11.47 20.21Q10.03 20.21 10.03 18.76L10.03 5Q10.03 3.79 11.23 3.79z'/><path d='M3.5 8.62c1.06 0 1.06 -0.97 2.13 -0.97s1.06 0.97 2.13 0.97M3.5 12.97c1.06 0 1.06 -0.97 2.13 -0.97s1.06 0.97 2.13 0.97M3.5 17.31c1.06 0 1.06 -0.97 2.13 -0.97s1.06 0.97 2.13 0.97'/><path d='M12.68 8.14v8.21'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
