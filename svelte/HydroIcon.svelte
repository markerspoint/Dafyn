<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.75c3.6 4 6.5 7.5 6.5 11.25a6.5 6.5 0 0 1-13 0c0-3.75 2.9-7.25 6.5-11.25z'/><path d='M12.85 10.43 9.45 15.1 12 15.1 11.15 18.07 14.55 13.4 12 13.4z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.85 10.43 9.45 15.1 12 15.1 11.15 18.07 14.55 13.4 12 13.4z' fill='black' stroke-width='1.25'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.75c3.6 4 6.5 7.5 6.5 11.25a6.5 6.5 0 0 1-13 0c0-3.75 2.9-7.25 6.5-11.25z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 2.75c3.6 4 6.5 7.5 6.5 11.25a6.5 6.5 0 0 1-13 0c0-3.75 2.9-7.25 6.5-11.25z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.75c3.6 4 6.5 7.5 6.5 11.25a6.5 6.5 0 0 1-13 0c0-3.75 2.9-7.25 6.5-11.25z'/><path d='M12.85 10.43 9.45 15.1 12 15.1 11.15 18.07 14.55 13.4 12 13.4z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
