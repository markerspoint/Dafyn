<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 5.3L7 7.39L7 13.48L5.25 11.73L3.5 13.48z'/><path d='M10.25 8.36L13.75 8.36L13.75 15.5L12 13.75L10.25 15.5z'/><path d='M17 7.39L20.5 5.3L20.5 13.48L18.75 11.73L17 13.48z'/><path d='M2.5 4.5Q12 12.5 21.5 4.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 5.3L7 7.39L7 13.48L5.25 11.73L3.5 13.48z'/><path d='M10.25 8.36L13.75 8.36L13.75 15.5L12 13.75L10.25 15.5z'/><path d='M17 7.39L20.5 5.3L20.5 13.48L18.75 11.73L17 13.48z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.5 4.5Q12 12.5 21.5 4.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 5.3L7 7.39L7 13.48L5.25 11.73L3.5 13.48z'/><path d='M10.25 8.36L13.75 8.36L13.75 15.5L12 13.75L10.25 15.5z'/><path d='M17 7.39L20.5 5.3L20.5 13.48L18.75 11.73L17 13.48z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 5.3L7 7.39L7 13.48L5.25 11.73L3.5 13.48z'/><path d='M10.25 8.36L13.75 8.36L13.75 15.5L12 13.75L10.25 15.5z'/><path d='M17 7.39L20.5 5.3L20.5 13.48L18.75 11.73L17 13.48z'/><path d='M2.5 4.5Q12 12.5 21.5 4.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
