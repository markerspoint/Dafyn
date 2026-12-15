<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.5c4.5 3.5 7 7 7 11a7 7 0 0 1-14 0c0-2.25 1-4.25 2.5-5.75.25 2 1.25 3.25 2.5 3.75 0-3.25.75-6.25 2-9z'/><path d='M12 20.5a2.75 2.75 0 0 1-2.75-2.75c0-1.75 1.25-3.25 2.75-4.75 1.5 1.5 2.75 3 2.75 4.75A2.75 2.75 0 0 1 12 20.5z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 20.5a2.75 2.75 0 0 1-2.75-2.75c0-1.75 1.25-3.25 2.75-4.75 1.5 1.5 2.75 3 2.75 4.75A2.75 2.75 0 0 1 12 20.5z' fill='black' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.5c4.5 3.5 7 7 7 11a7 7 0 0 1-14 0c0-2.25 1-4.25 2.5-5.75.25 2 1.25 3.25 2.5 3.75 0-3.25.75-6.25 2-9z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 2.5c4.5 3.5 7 7 7 11a7 7 0 0 1-14 0c0-2.25 1-4.25 2.5-5.75.25 2 1.25 3.25 2.5 3.75 0-3.25.75-6.25 2-9z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.5c4.5 3.5 7 7 7 11a7 7 0 0 1-14 0c0-2.25 1-4.25 2.5-5.75.25 2 1.25 3.25 2.5 3.75 0-3.25.75-6.25 2-9z'/><path d='M12 20.5a2.75 2.75 0 0 1-2.75-2.75c0-1.75 1.25-3.25 2.75-4.75 1.5 1.5 2.75 3 2.75 4.75A2.75 2.75 0 0 1 12 20.5z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
