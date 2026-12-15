<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='7.52' width='15.5' height='9.79' rx='2.45'/><path d='M8.53 7.52 12 4.86 15.47 7.52'/><path d='M7.51 17.3v0.61a1.22 1.22 0 0 0 1.22 1.22h6.53a1.22 1.22 0 0 0 1.22 -1.22V17.3'/><path d='M7.51 14.25 9.96 11.59l2.04 1.63 4.49 -3.67'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.51 14.25 9.96 11.59l2.04 1.63 4.49 -3.67'/><path d='M7.92 17.3h8.16' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='7.52' width='15.5' height='9.79' rx='2.45'/><path d='M7.51 17.3v0.61a1.22 1.22 0 0 0 1.22 1.22h6.53a1.22 1.22 0 0 0 1.22 -1.22V17.3z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.53 7.52 12 4.86 15.47 7.52'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.25' y='7.52' width='15.5' height='9.79' rx='2.45'/><path d='M7.51 17.3v0.61a1.22 1.22 0 0 0 1.22 1.22h6.53a1.22 1.22 0 0 0 1.22 -1.22V17.3z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='7.52' width='15.5' height='9.79' rx='2.45'/><path d='M8.53 7.52 12 4.86 15.47 7.52'/><path d='M7.51 17.3v0.61a1.22 1.22 0 0 0 1.22 1.22h6.53a1.22 1.22 0 0 0 1.22 -1.22V17.3'/><path d='M7.51 14.25 9.96 11.59l2.04 1.63 4.49 -3.67'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
