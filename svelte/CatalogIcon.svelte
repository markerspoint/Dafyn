<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 6.5C10.25 5 7.75 4.5 5.25 4.5H4.5c-.7 0-1.25.55-1.25 1.25v11.5c0 .7.55 1.25 1.25 1.25h1c2.4 0 4.75.6 6.5 2 1.75-1.4 4.1-2 6.5-2h1c.7 0 1.25-.55 1.25-1.25V5.75c0-.7-.55-1.25-1.25-1.25h-.75c-2.5 0-5 .5-6.75 2z'/><path d='M12 6.5v13'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 7v12.5' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 6.5C10.25 5 7.75 4.5 5.25 4.5H4.5c-.7 0-1.25.55-1.25 1.25v11.5c0 .7.55 1.25 1.25 1.25h1c2.4 0 4.75.6 6.5 2 1.75-1.4 4.1-2 6.5-2h1c.7 0 1.25-.55 1.25-1.25V5.75c0-.7-.55-1.25-1.25-1.25h-.75c-2.5 0-5 .5-6.75 2z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 6.5C10.25 5 7.75 4.5 5.25 4.5H4.5c-.7 0-1.25.55-1.25 1.25v11.5c0 .7.55 1.25 1.25 1.25h1c2.4 0 4.75.6 6.5 2 1.75-1.4 4.1-2 6.5-2h1c.7 0 1.25-.55 1.25-1.25V5.75c0-.7-.55-1.25-1.25-1.25h-.75c-2.5 0-5 .5-6.75 2z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 6.5C10.25 5 7.75 4.5 5.25 4.5H4.5c-.7 0-1.25.55-1.25 1.25v11.5c0 .7.55 1.25 1.25 1.25h1c2.4 0 4.75.6 6.5 2 1.75-1.4 4.1-2 6.5-2h1c.7 0 1.25-.55 1.25-1.25V5.75c0-.7-.55-1.25-1.25-1.25h-.75c-2.5 0-5 .5-6.75 2z'/><path d='M12 6.5v13'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
