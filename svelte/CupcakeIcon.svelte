<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.3 12.84h13.41l-1.53 6.32a1.68 1.68 0 0 1 -1.63 1.34H8.46a1.68 1.68 0 0 1 -1.63 -1.34z'/><path d='M5.06 12.84a2.87 2.87 0 0 1 1.68 -5.27 5.51 5.51 0 0 1 10.54 0 2.87 2.87 0 0 1 1.68 5.27z'/><path d='M10.08 15.71v1.92M13.92 15.71v1.92'/><path d='M12 4.94V3.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.38 12.84h17.24' stroke-width='1.5'/><path d='M10.08 15.71v1.92M13.92 15.71v1.92' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.3 12.84h13.41l-1.53 6.32a1.68 1.68 0 0 1 -1.63 1.34H8.46a1.68 1.68 0 0 1 -1.63 -1.34z'/><path d='M5.06 12.84a2.87 2.87 0 0 1 1.68 -5.27 5.51 5.51 0 0 1 10.54 0 2.87 2.87 0 0 1 1.68 5.27z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.3 12.84h13.41l-1.53 6.32a1.68 1.68 0 0 1 -1.63 1.34H8.46a1.68 1.68 0 0 1 -1.63 -1.34z'/><path d='M5.06 12.84a2.87 2.87 0 0 1 1.68 -5.27 5.51 5.51 0 0 1 10.54 0 2.87 2.87 0 0 1 1.68 5.27z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.3 12.84h13.41l-1.53 6.32a1.68 1.68 0 0 1 -1.63 1.34H8.46a1.68 1.68 0 0 1 -1.63 -1.34z'/><path d='M5.06 12.84a2.87 2.87 0 0 1 1.68 -5.27 5.51 5.51 0 0 1 10.54 0 2.87 2.87 0 0 1 1.68 5.27z'/><path d='M10.08 15.71v1.92M13.92 15.71v1.92'/><path d='M12 4.94V3.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
