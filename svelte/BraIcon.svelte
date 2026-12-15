<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 15a4.25 5.5 0 0 1 8.25-1.5A4.25 5.5 0 0 1 20.25 15z'/><rect x='3' y='15' width='18' height='4' rx='2'/><path d='M12 13.5V15'/><path d='M5.75 11.25 6.5 4M18.25 11.25 17.5 4'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2 15h20' stroke-width='1.5'/><path d='M12 13.5V15' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 15a4.25 5.5 0 0 1 8.25-1.5A4.25 5.5 0 0 1 20.25 15z'/><rect x='3' y='15' width='18' height='4' rx='2'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.75 11.25 6.5 4M18.25 11.25 17.5 4'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.75 15a4.25 5.5 0 0 1 8.25-1.5A4.25 5.5 0 0 1 20.25 15z'/><rect x='3' y='15' width='18' height='4' rx='2'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 15a4.25 5.5 0 0 1 8.25-1.5A4.25 5.5 0 0 1 20.25 15z'/><rect x='3' y='15' width='18' height='4' rx='2'/><path d='M12 13.5V15'/><path d='M5.75 11.25 6.5 4M18.25 11.25 17.5 4'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
