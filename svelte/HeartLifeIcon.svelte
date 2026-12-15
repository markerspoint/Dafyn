<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 20.25c-.4 0-.8-.15-1.1-.4C6.6 16.3 3.25 13.2 3.25 9.4A4.9 4.9 0 0 1 8.1 4.5c1.6 0 3 .8 3.9 2 .9-1.2 2.3-2 3.9-2a4.9 4.9 0 0 1 4.85 4.9c0 3.8-3.35 6.9-7.65 10.45-.3.25-.7.4-1.1.4z'/><path d='M12 9.5v5M9.5 12h5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 9.5v5M9.5 12h5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 20.25c-.4 0-.8-.15-1.1-.4C6.6 16.3 3.25 13.2 3.25 9.4A4.9 4.9 0 0 1 8.1 4.5c1.6 0 3 .8 3.9 2 .9-1.2 2.3-2 3.9-2a4.9 4.9 0 0 1 4.85 4.9c0 3.8-3.35 6.9-7.65 10.45-.3.25-.7.4-1.1.4z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 20.25c-.4 0-.8-.15-1.1-.4C6.6 16.3 3.25 13.2 3.25 9.4A4.9 4.9 0 0 1 8.1 4.5c1.6 0 3 .8 3.9 2 .9-1.2 2.3-2 3.9-2a4.9 4.9 0 0 1 4.85 4.9c0 3.8-3.35 6.9-7.65 10.45-.3.25-.7.4-1.1.4z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 20.25c-.4 0-.8-.15-1.1-.4C6.6 16.3 3.25 13.2 3.25 9.4A4.9 4.9 0 0 1 8.1 4.5c1.6 0 3 .8 3.9 2 .9-1.2 2.3-2 3.9-2a4.9 4.9 0 0 1 4.85 4.9c0 3.8-3.35 6.9-7.65 10.45-.3.25-.7.4-1.1.4z'/><path d='M12 9.5v5M9.5 12h5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
