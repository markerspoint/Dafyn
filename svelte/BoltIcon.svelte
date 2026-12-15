<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.69' y='3.5' width='12.63' height='4.86' rx='1.7'/><path d='M9.09 8.35v10.44a1.7 1.7 0 0 0 1.7 1.7h2.43A1.7 1.7 0 0 0 14.91 18.8V8.35'/><path d='M10.06 3.5v4.86M13.94 3.5v4.86'/><path d='M9.09 12.48h5.83M9.09 16.13h5.83'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='5.69' y='3.5' width='12.63' height='4.86' rx='1.7'/><rect x='9.09' y='8.35' width='5.83' height='12.14' rx='1.7'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.06 3.5v4.86M13.94 3.5v4.86' stroke-width='1.5'/><path d='M9.09 12.48h5.83M9.09 16.13h5.83' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.69' y='3.5' width='12.63' height='4.86' rx='1.7'/><rect x='9.09' y='8.35' width='5.83' height='12.14' rx='1.7'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='5.69' y='3.5' width='12.63' height='4.86' rx='1.7'/><rect x='9.09' y='8.35' width='5.83' height='12.14' rx='1.7'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.69' y='3.5' width='12.63' height='4.86' rx='1.7'/><path d='M9.09 8.35v10.44a1.7 1.7 0 0 0 1.7 1.7h2.43A1.7 1.7 0 0 0 14.91 18.8V8.35'/><path d='M10.06 3.5v4.86M13.94 3.5v4.86'/><path d='M9.09 12.48h5.83M9.09 16.13h5.83'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
