<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.75 8.5C6.75 5.25 9 3 12 3s5.25 2.25 5.25 5.5a5.25 5.25 0 0 1-10.5 0z'/><path d='M12 18.5c.75-2.25 2.75-3.5 5.5-3.5-.5 2.5-2.75 3.75-5.5 3.5z'/><path d='M8.75 9.25c1.75 1.75 4.75 1.75 6.5 0M10.25 5.75c.5 1.25 3 1.25 3.5 0'/><path d='M12 13.75v7.75'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.75 9.25c1.75 1.75 4.75 1.75 6.5 0M10.25 5.75c.5 1.25 3 1.25 3.5 0' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.75 8.5C6.75 5.25 9 3 12 3s5.25 2.25 5.25 5.5a5.25 5.25 0 0 1-10.5 0z'/><path d='M12 18.5c.75-2.25 2.75-3.5 5.5-3.5-.5 2.5-2.75 3.75-5.5 3.5z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 13.75v7.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.75 8.5C6.75 5.25 9 3 12 3s5.25 2.25 5.25 5.5a5.25 5.25 0 0 1-10.5 0z'/><path d='M12 18.5c.75-2.25 2.75-3.5 5.5-3.5-.5 2.5-2.75 3.75-5.5 3.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.75 8.5C6.75 5.25 9 3 12 3s5.25 2.25 5.25 5.5a5.25 5.25 0 0 1-10.5 0z'/><path d='M12 18.5c.75-2.25 2.75-3.5 5.5-3.5-.5 2.5-2.75 3.75-5.5 3.5z'/><path d='M8.75 9.25c1.75 1.75 4.75 1.75 6.5 0M10.25 5.75c.5 1.25 3 1.25 3.5 0'/><path d='M12 13.75v7.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
