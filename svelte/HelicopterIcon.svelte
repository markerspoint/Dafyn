<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 11.78A4.33 4.33 0 0 1 8.58 7.45H11.54a3.65 3.65 0 0 1 3.65 3.65v3.42a1.82 1.82 0 0 1 -1.82 1.82H8.58A4.33 4.33 0 0 1 4.25 12z'/><path d='M4.7 4.71h13.68M11.54 4.71v2.74M15.19 11.32h4.56M19.75 9.72v3.19M6.07 19.3h10.03M8.35 16.33v2.96M12.91 16.33v2.96'/><path d='M6.07 11.09a1.82 1.82 0 0 1 1.82 -1.82h1.82v3.42H6.07z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.07 11.09a1.82 1.82 0 0 1 1.82 -1.82h1.82v3.42H6.07z' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 11.78A4.33 4.33 0 0 1 8.58 7.45H11.54a3.65 3.65 0 0 1 3.65 3.65v3.42a1.82 1.82 0 0 1 -1.82 1.82H8.58A4.33 4.33 0 0 1 4.25 12z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.7 4.71h13.68M11.54 4.71v2.74M15.19 11.32h4.56M19.75 9.72v3.19M6.07 19.3h10.03M8.35 16.33v2.96M12.91 16.33v2.96'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.25 11.78A4.33 4.33 0 0 1 8.58 7.45H11.54a3.65 3.65 0 0 1 3.65 3.65v3.42a1.82 1.82 0 0 1 -1.82 1.82H8.58A4.33 4.33 0 0 1 4.25 12z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 11.78A4.33 4.33 0 0 1 8.58 7.45H11.54a3.65 3.65 0 0 1 3.65 3.65v3.42a1.82 1.82 0 0 1 -1.82 1.82H8.58A4.33 4.33 0 0 1 4.25 12z'/><path d='M4.7 4.71h13.68M11.54 4.71v2.74M15.19 11.32h4.56M19.75 9.72v3.19M6.07 19.3h10.03M8.35 16.33v2.96M12.91 16.33v2.96'/><path d='M6.07 11.09a1.82 1.82 0 0 1 1.82 -1.82h1.82v3.42H6.07z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
