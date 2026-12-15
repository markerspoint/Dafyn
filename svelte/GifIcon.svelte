<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='5.5' width='18.5' height='13' rx='4'/><path d='M10 10.1a1.9 1.9 0 0 0-1.6-.85H8a2 2 0 0 0-2 2v1.5a2 2 0 0 0 2 2h.3a1.7 1.7 0 0 0 1.7-1.7v-.55H8.5M12.75 9.25v5.5M15.75 14.75v-5.5h2.75M15.75 12h2.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10 10.1a1.9 1.9 0 0 0-1.6-.85H8a2 2 0 0 0-2 2v1.5a2 2 0 0 0 2 2h.3a1.7 1.7 0 0 0 1.7-1.7v-.55H8.5M12.75 9.25v5.5M15.75 14.75v-5.5h2.75M15.75 12h2.25' stroke-width='1.7'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='5.5' width='18.5' height='13' rx='4'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='2.75' y='5.5' width='18.5' height='13' rx='4'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='5.5' width='18.5' height='13' rx='4'/><path d='M10 10.1a1.9 1.9 0 0 0-1.6-.85H8a2 2 0 0 0-2 2v1.5a2 2 0 0 0 2 2h.3a1.7 1.7 0 0 0 1.7-1.7v-.55H8.5M12.75 9.25v5.5M15.75 14.75v-5.5h2.75M15.75 12h2.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
