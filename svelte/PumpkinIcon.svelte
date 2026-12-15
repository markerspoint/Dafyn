<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 7c-1-.75-2.5-1.25-3.75-1.25C5.5 5.75 3.25 9 3.25 13.25s2.25 7.25 5 7.25c1.4 0 2.5-.5 3.75-1 1.25.5 2.35 1 3.75 1 2.75 0 5-3 5-7.25S18.5 5.75 15.75 5.75C14.5 5.75 13 6.25 12 7z'/><path d='M9.5 6.25c-1.25 2-1.75 4.5-1.75 7s.5 5 1.75 7M14.5 6.25c1.25 2 1.75 4.5 1.75 7s-.5 5-1.75 7'/><path d='M12 7c0-1.75.75-3 2.25-3.75'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.25 8.25c-.9 1.6-1.5 3.25-1.5 5s.5 3.5 1.4 5M14.75 8.25c.9 1.6 1.5 3.25 1.5 5s-.5 3.5-1.4 5' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 7c-1-.75-2.5-1.25-3.75-1.25C5.5 5.75 3.25 9 3.25 13.25s2.25 7.25 5 7.25c1.4 0 2.5-.5 3.75-1 1.25.5 2.35 1 3.75 1 2.75 0 5-3 5-7.25S18.5 5.75 15.75 5.75C14.5 5.75 13 6.25 12 7z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 7c0-1.75.75-3 2.25-3.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 7c-1-.75-2.5-1.25-3.75-1.25C5.5 5.75 3.25 9 3.25 13.25s2.25 7.25 5 7.25c1.4 0 2.5-.5 3.75-1 1.25.5 2.35 1 3.75 1 2.75 0 5-3 5-7.25S18.5 5.75 15.75 5.75C14.5 5.75 13 6.25 12 7z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 7c-1-.75-2.5-1.25-3.75-1.25C5.5 5.75 3.25 9 3.25 13.25s2.25 7.25 5 7.25c1.4 0 2.5-.5 3.75-1 1.25.5 2.35 1 3.75 1 2.75 0 5-3 5-7.25S18.5 5.75 15.75 5.75C14.5 5.75 13 6.25 12 7z'/><path d='M9.5 6.25c-1.25 2-1.75 4.5-1.75 7s.5 5 1.75 7M14.5 6.25c1.25 2 1.75 4.5 1.75 7s-.5 5-1.75 7'/><path d='M12 7c0-1.75.75-3 2.25-3.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
