<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 7.5A4.5 4.5 0 0 1 8 3H16A4.5 4.5 0 0 1 20.5 7.5V13A4.5 4.5 0 0 1 16 17.5H9.75L5.75 20.5V16.9A4.5 4.5 0 0 1 3.5 13z'/><rect x='9.75' y='6.25' width='4.5' height='6.25' rx='2.25'/><path d='M7.75 10.75a4.25 4.25 0 0 0 8.5 0M12 15v1.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='10.25' y='6.5' width='3.5' height='5.75' rx='1.75' fill='black'/><path d='M7.75 10.75a4.25 4.25 0 0 0 8.5 0M12 15v1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 7.5A4.5 4.5 0 0 1 8 3H16A4.5 4.5 0 0 1 20.5 7.5V13A4.5 4.5 0 0 1 16 17.5H9.75L5.75 20.5V16.9A4.5 4.5 0 0 1 3.5 13z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 7.5A4.5 4.5 0 0 1 8 3H16A4.5 4.5 0 0 1 20.5 7.5V13A4.5 4.5 0 0 1 16 17.5H9.75L5.75 20.5V16.9A4.5 4.5 0 0 1 3.5 13z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 7.5A4.5 4.5 0 0 1 8 3H16A4.5 4.5 0 0 1 20.5 7.5V13A4.5 4.5 0 0 1 16 17.5H9.75L5.75 20.5V16.9A4.5 4.5 0 0 1 3.5 13z'/><rect x='9.75' y='6.25' width='4.5' height='6.25' rx='2.25'/><path d='M7.75 10.75a4.25 4.25 0 0 0 8.5 0M12 15v1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
