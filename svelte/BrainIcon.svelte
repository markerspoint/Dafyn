<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 5A3.25 3.25 0 0 0 6.25 6.25 3.5 3.5 0 0 0 3.75 11.75 3.5 3.5 0 0 0 5.75 17.5 3.25 3.25 0 0 0 12 19z'/><path d='M12 5A3.25 3.25 0 0 1 17.75 6.25 3.5 3.5 0 0 1 20.25 11.75 3.5 3.5 0 0 1 18.25 17.5 3.25 3.25 0 0 1 12 19z'/><path d='M7.75 10.25a2 2 0 0 1 2 2M16.25 10.25a2 2 0 0 0-2 2'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 5.5v13' stroke-width='1.6'/><path d='M7.75 10.25a2 2 0 0 1 2 2M16.25 10.25a2 2 0 0 0-2 2' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 5A3.25 3.25 0 0 0 6.25 6.25 3.5 3.5 0 0 0 3.75 11.75 3.5 3.5 0 0 0 5.75 17.5 3.25 3.25 0 0 0 12 19z'/><path d='M12 5A3.25 3.25 0 0 1 17.75 6.25 3.5 3.5 0 0 1 20.25 11.75 3.5 3.5 0 0 1 18.25 17.5 3.25 3.25 0 0 1 12 19z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 5A3.25 3.25 0 0 0 6.25 6.25 3.5 3.5 0 0 0 3.75 11.75 3.5 3.5 0 0 0 5.75 17.5 3.25 3.25 0 0 0 12 19z'/><path d='M12 5A3.25 3.25 0 0 1 17.75 6.25 3.5 3.5 0 0 1 20.25 11.75 3.5 3.5 0 0 1 18.25 17.5 3.25 3.25 0 0 1 12 19z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 5A3.25 3.25 0 0 0 6.25 6.25 3.5 3.5 0 0 0 3.75 11.75 3.5 3.5 0 0 0 5.75 17.5 3.25 3.25 0 0 0 12 19z'/><path d='M12 5A3.25 3.25 0 0 1 17.75 6.25 3.5 3.5 0 0 1 20.25 11.75 3.5 3.5 0 0 1 18.25 17.5 3.25 3.25 0 0 1 12 19z'/><path d='M7.75 10.25a2 2 0 0 1 2 2M16.25 10.25a2 2 0 0 0-2 2'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
