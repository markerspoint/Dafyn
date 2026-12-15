<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.25 9L7.5 9Q8.5 9 9.26 8.35L12.59 5.53Q13.5 4.75 13.5 5.95L13.5 18.05Q13.5 19.25 12.59 18.47L9.26 15.65Q8.5 15 7.5 15L6.25 15Q4.75 15 4.75 13.5L4.75 10.5Q4.75 9 6.25 9z'/><path d='M17.5 9a4.5 4.5 0 0 1 0 6'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.25 9L7.5 9Q8.5 9 9.26 8.35L12.59 5.53Q13.5 4.75 13.5 5.95L13.5 18.05Q13.5 19.25 12.59 18.47L9.26 15.65Q8.5 15 7.5 15L6.25 15Q4.75 15 4.75 13.5L4.75 10.5Q4.75 9 6.25 9z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.5 9a4.5 4.5 0 0 1 0 6'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.25 9L7.5 9Q8.5 9 9.26 8.35L12.59 5.53Q13.5 4.75 13.5 5.95L13.5 18.05Q13.5 19.25 12.59 18.47L9.26 15.65Q8.5 15 7.5 15L6.25 15Q4.75 15 4.75 13.5L4.75 10.5Q4.75 9 6.25 9z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.25 9L7.5 9Q8.5 9 9.26 8.35L12.59 5.53Q13.5 4.75 13.5 5.95L13.5 18.05Q13.5 19.25 12.59 18.47L9.26 15.65Q8.5 15 7.5 15L6.25 15Q4.75 15 4.75 13.5L4.75 10.5Q4.75 9 6.25 9z'/><path d='M17.5 9a4.5 4.5 0 0 1 0 6'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
