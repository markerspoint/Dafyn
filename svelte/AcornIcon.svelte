<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 10.5C4.5 7.25 7.75 5.25 12 5.25s7.5 2 7.5 5.25z'/><path d='M6 10.5h12v.75c0 4.75-2.75 8.25-6 10.25-3.25-2-6-5.5-6-10.25z'/><path d='M12 5.25c0-1.25.5-2.25 1.75-2.75'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 10.5h15' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 10.5C4.5 7.25 7.75 5.25 12 5.25s7.5 2 7.5 5.25z'/><path d='M6 10.5h12v.75c0 4.75-2.75 8.25-6 10.25-3.25-2-6-5.5-6-10.25z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 5.25c0-1.25.5-2.25 1.75-2.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.5 10.5C4.5 7.25 7.75 5.25 12 5.25s7.5 2 7.5 5.25z'/><path d='M6 10.5h12v.75c0 4.75-2.75 8.25-6 10.25-3.25-2-6-5.5-6-10.25z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 10.5C4.5 7.25 7.75 5.25 12 5.25s7.5 2 7.5 5.25z'/><path d='M6 10.5h12v.75c0 4.75-2.75 8.25-6 10.25-3.25-2-6-5.5-6-10.25z'/><path d='M12 5.25c0-1.25.5-2.25 1.75-2.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
