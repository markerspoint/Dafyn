<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 9L5.75 9Q6.75 9 7.51 8.35L10.84 5.53Q11.75 4.75 11.75 5.95L11.75 18.05Q11.75 19.25 10.84 18.47L7.51 15.65Q6.75 15 5.75 15L4.5 15Q3 15 3 13.5L3 10.5Q3 9 4.5 9z'/><path d='M15.25 9.25a4 4 0 0 1 0 5.5'/><path d='M18 6.5a8 8 0 0 1 0 11'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 9L5.75 9Q6.75 9 7.51 8.35L10.84 5.53Q11.75 4.75 11.75 5.95L11.75 18.05Q11.75 19.25 10.84 18.47L7.51 15.65Q6.75 15 5.75 15L4.5 15Q3 15 3 13.5L3 10.5Q3 9 4.5 9z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.25 9.25a4 4 0 0 1 0 5.5'/><path d='M18 6.5a8 8 0 0 1 0 11'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.5 9L5.75 9Q6.75 9 7.51 8.35L10.84 5.53Q11.75 4.75 11.75 5.95L11.75 18.05Q11.75 19.25 10.84 18.47L7.51 15.65Q6.75 15 5.75 15L4.5 15Q3 15 3 13.5L3 10.5Q3 9 4.5 9z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 9L5.75 9Q6.75 9 7.51 8.35L10.84 5.53Q11.75 4.75 11.75 5.95L11.75 18.05Q11.75 19.25 10.84 18.47L7.51 15.65Q6.75 15 5.75 15L4.5 15Q3 15 3 13.5L3 10.5Q3 9 4.5 9z'/><path d='M15.25 9.25a4 4 0 0 1 0 5.5'/><path d='M18 6.5a8 8 0 0 1 0 11'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
