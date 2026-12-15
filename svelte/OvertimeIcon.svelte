<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.46 18.79A7.75 7.75 0 1 1 18.79 9.46'/><path d='M11.25 7.25v4H8.25'/><path d='M21.48 18.46A4.76 4.76 0 1 1 15.54 12.52a3.78 3.78 0 0 0 5.94 5.94z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.25 7.25v4H8.25'/><circle cx='17' cy='17' r='6.5' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='11.25' cy='11.25' r='7.75'/><path d='M21.48 18.46A4.76 4.76 0 1 1 15.54 12.52a3.78 3.78 0 0 0 5.94 5.94z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='11.25' cy='11.25' r='7.75'/><path d='M21.48 18.46A4.76 4.76 0 1 1 15.54 12.52a3.78 3.78 0 0 0 5.94 5.94z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.46 18.79A7.75 7.75 0 1 1 18.79 9.46'/><path d='M11.25 7.25v4H8.25'/><path d='M21.48 18.46A4.76 4.76 0 1 1 15.54 12.52a3.78 3.78 0 0 0 5.94 5.94z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
