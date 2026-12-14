<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.75 7c0-1.5.75-2.5 2.25-3 .75 1 1.75 1.5 3 1.5s2.25-.5 3-1.5c1.5.5 2.25 1.5 2.25 3v1.75a5.25 5.25 0 0 1-10.5 0z'/><path d='M9.25 8.5c1.75 1.25 3.75 1.25 5.5 0'/><path d='M12 14v7.25'/><path d='M12 18.5c.75-2.5 3.25-3.75 5.75-3.25-.5 2.5-3 3.75-5.75 3.25z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.25 8.5c1.75 1.25 3.75 1.25 5.5 0' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.75 7c0-1.5.75-2.5 2.25-3 .75 1 1.75 1.5 3 1.5s2.25-.5 3-1.5c1.5.5 2.25 1.5 2.25 3v1.75a5.25 5.25 0 0 1-10.5 0z'/><path d='M12 18.5c.75-2.5 3.25-3.75 5.75-3.25-.5 2.5-3 3.75-5.75 3.25z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 14v7.25'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M6.75 7c0-1.5.75-2.5 2.25-3 .75 1 1.75 1.5 3 1.5s2.25-.5 3-1.5c1.5.5 2.25 1.5 2.25 3v1.75a5.25 5.25 0 0 1-10.5 0z'/><path d='M12 18.5c.75-2.5 3.25-3.75 5.75-3.25-.5 2.5-3 3.75-5.75 3.25z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.75 7c0-1.5.75-2.5 2.25-3 .75 1 1.75 1.5 3 1.5s2.25-.5 3-1.5c1.5.5 2.25 1.5 2.25 3v1.75a5.25 5.25 0 0 1-10.5 0z'/><path d='M9.25 8.5c1.75 1.25 3.75 1.25 5.5 0'/><path d='M12 14v7.25'/><path d='M12 18.5c.75-2.5 3.25-3.75 5.75-3.25-.5 2.5-3 3.75-5.75 3.25z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
