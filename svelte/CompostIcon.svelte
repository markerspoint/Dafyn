<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 20.5c0-4.5 4-8 9-8s9 3.5 9 8z'/><path d='M12 12.5c0-3.5 2.25-6 6-6 0 3.5-2.25 6-6 6z'/><path d='M12 10.5c0-2.75-1.75-4.75-4.75-4.75 0 2.75 1.75 4.75 4.75 4.75z'/><path d='M8 17.25h.01M12 16h.01M16 17.25h.01'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 17.25h.01M12 16h.01M16 17.25h.01' stroke-width='2.4'/><path d='M10 12.75h4' stroke-width='1.4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 20.5c0-4.5 4-8 9-8s9 3.5 9 8z'/><path d='M12 12.5c0-3.5 2.25-6 6-6 0 3.5-2.25 6-6 6z'/><path d='M12 10.5c0-2.75-1.75-4.75-4.75-4.75 0 2.75 1.75 4.75 4.75 4.75z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3 20.5c0-4.5 4-8 9-8s9 3.5 9 8z'/><path d='M12 12.5c0-3.5 2.25-6 6-6 0 3.5-2.25 6-6 6z'/><path d='M12 10.5c0-2.75-1.75-4.75-4.75-4.75 0 2.75 1.75 4.75 4.75 4.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 20.5c0-4.5 4-8 9-8s9 3.5 9 8z'/><path d='M12 12.5c0-3.5 2.25-6 6-6 0 3.5-2.25 6-6 6z'/><path d='M12 10.5c0-2.75-1.75-4.75-4.75-4.75 0 2.75 1.75 4.75 4.75 4.75z'/><path d='M8 17.25h.01M12 16h.01M16 17.25h.01'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
