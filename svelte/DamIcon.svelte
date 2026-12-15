<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.75 3.5L12.75 3.5Q14 3.5 14.46 4.66L20.2 19.11Q20.75 20.5 19.25 20.5L11 20.5Q9.5 20.5 9.5 19L9.5 4.75Q9.5 3.5 10.75 3.5z'/><path d='M2.75 8.5c1.1 0 1.1-1 2.2-1s1.1 1 2.2 1M2.75 13c1.1 0 1.1-1 2.2-1s1.1 1 2.2 1M2.75 17.5c1.1 0 1.1-1 2.2-1s1.1 1 2.2 1'/><path d='M12.25 8v8.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.25 8v8.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.75 3.5L12.75 3.5Q14 3.5 14.46 4.66L20.2 19.11Q20.75 20.5 19.25 20.5L11 20.5Q9.5 20.5 9.5 19L9.5 4.75Q9.5 3.5 10.75 3.5z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.75 8.5c1.1 0 1.1-1 2.2-1s1.1 1 2.2 1M2.75 13c1.1 0 1.1-1 2.2-1s1.1 1 2.2 1M2.75 17.5c1.1 0 1.1-1 2.2-1s1.1 1 2.2 1'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M10.75 3.5L12.75 3.5Q14 3.5 14.46 4.66L20.2 19.11Q20.75 20.5 19.25 20.5L11 20.5Q9.5 20.5 9.5 19L9.5 4.75Q9.5 3.5 10.75 3.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.75 3.5L12.75 3.5Q14 3.5 14.46 4.66L20.2 19.11Q20.75 20.5 19.25 20.5L11 20.5Q9.5 20.5 9.5 19L9.5 4.75Q9.5 3.5 10.75 3.5z'/><path d='M2.75 8.5c1.1 0 1.1-1 2.2-1s1.1 1 2.2 1M2.75 13c1.1 0 1.1-1 2.2-1s1.1 1 2.2 1M2.75 17.5c1.1 0 1.1-1 2.2-1s1.1 1 2.2 1'/><path d='M12.25 8v8.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
