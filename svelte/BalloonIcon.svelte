<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.75c4 0 6.75 3.1 6.75 6.85 0 4.25-3.4 7.65-6.75 7.65S5.25 13.85 5.25 9.6C5.25 5.85 8 2.75 12 2.75z'/><path d='M12 17.25l1.25 1.75h-2.5z'/><path d='M8.5 9a3.75 3.75 0 0 1 2.5-3.25'/><path d='M12 19c-.75 1 .5 1.5 0 2.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 9a3.75 3.75 0 0 1 2.5-3.25' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.75c4 0 6.75 3.1 6.75 6.85 0 4.25-3.4 7.65-6.75 7.65S5.25 13.85 5.25 9.6C5.25 5.85 8 2.75 12 2.75z'/><path d='M12 17.25l1.25 1.75h-2.5z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 19c-.75 1 .5 1.5 0 2.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 2.75c4 0 6.75 3.1 6.75 6.85 0 4.25-3.4 7.65-6.75 7.65S5.25 13.85 5.25 9.6C5.25 5.85 8 2.75 12 2.75z'/><path d='M12 17.25l1.25 1.75h-2.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.75c4 0 6.75 3.1 6.75 6.85 0 4.25-3.4 7.65-6.75 7.65S5.25 13.85 5.25 9.6C5.25 5.85 8 2.75 12 2.75z'/><path d='M12 17.25l1.25 1.75h-2.5z'/><path d='M8.5 9a3.75 3.75 0 0 1 2.5-3.25'/><path d='M12 19c-.75 1 .5 1.5 0 2.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
