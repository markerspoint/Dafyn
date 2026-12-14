<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 14.25c3.25-.75 6.5-.25 9 1.75 2.5-2 5.75-2.5 9-1.75v5.5c-3.25-.75-6.5-.25-9 1.75-2.5-2-5.75-2.5-9-1.75z'/><path d='M12 16v5.25'/><path d='M12 12.25V3.5M8.75 6.75 12 3.5l3.25 3.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 16.25v4.75' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 14.25c3.25-.75 6.5-.25 9 1.75 2.5-2 5.75-2.5 9-1.75v5.5c-3.25-.75-6.5-.25-9 1.75-2.5-2-5.75-2.5-9-1.75z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 12.25V3.5M8.75 6.75 12 3.5l3.25 3.25'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M3 14.25c3.25-.75 6.5-.25 9 1.75 2.5-2 5.75-2.5 9-1.75v5.5c-3.25-.75-6.5-.25-9 1.75-2.5-2-5.75-2.5-9-1.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 14.25c3.25-.75 6.5-.25 9 1.75 2.5-2 5.75-2.5 9-1.75v5.5c-3.25-.75-6.5-.25-9 1.75-2.5-2-5.75-2.5-9-1.75z'/><path d='M12 16v5.25'/><path d='M12 12.25V3.5M8.75 6.75 12 3.5l3.25 3.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
