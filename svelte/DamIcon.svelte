<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.75 3.5L13.25 3.5Q14.5 3.5 14.92 4.68L20 19.09Q20.5 20.5 19 20.5L12 20.5Q10.5 20.5 10.5 19L10.5 4.75Q10.5 3.5 11.75 3.5z'/><path d='M3 8.5c1.17 0 1.17-1 2.33-1s1.17 1 2.33 1M3 13c1.17 0 1.17-1 2.33-1s1.17 1 2.33 1M3 17.5c1.17 0 1.17-1 2.33-1s1.17 1 2.33 1'/><path d='M12.75 8.5v8.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.75 8.5v8.5' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.75 3.5L13.25 3.5Q14.5 3.5 14.92 4.68L20 19.09Q20.5 20.5 19 20.5L12 20.5Q10.5 20.5 10.5 19L10.5 4.75Q10.5 3.5 11.75 3.5z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 8.5c1.17 0 1.17-1 2.33-1s1.17 1 2.33 1M3 13c1.17 0 1.17-1 2.33-1s1.17 1 2.33 1M3 17.5c1.17 0 1.17-1 2.33-1s1.17 1 2.33 1'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M11.75 3.5L13.25 3.5Q14.5 3.5 14.92 4.68L20 19.09Q20.5 20.5 19 20.5L12 20.5Q10.5 20.5 10.5 19L10.5 4.75Q10.5 3.5 11.75 3.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.75 3.5L13.25 3.5Q14.5 3.5 14.92 4.68L20 19.09Q20.5 20.5 19 20.5L12 20.5Q10.5 20.5 10.5 19L10.5 4.75Q10.5 3.5 11.75 3.5z'/><path d='M3 8.5c1.17 0 1.17-1 2.33-1s1.17 1 2.33 1M3 13c1.17 0 1.17-1 2.33-1s1.17 1 2.33 1M3 17.5c1.17 0 1.17-1 2.33-1s1.17 1 2.33 1'/><path d='M12.75 8.5v8.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
