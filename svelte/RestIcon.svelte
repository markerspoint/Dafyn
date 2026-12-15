<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.5 3.5L15 9.25Q15.5 9.75 15 10.25L12.25 13L15.5 16.75Q16 17.5 15 17.25C12.75 16.75 11.25 17.75 12.75 20.25Q13 21 12.25 20.5C9.5 18.5 9.75 15.5 12 15.5L8.75 11.75Q8.25 11.25 8.75 10.75L11.25 8L9 4.25Q8.75 3.25 9.5 3.5z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.5 3.5L15 9.25Q15.5 9.75 15 10.25L12.25 13L15.5 16.75Q16 17.5 15 17.25C12.75 16.75 11.25 17.75 12.75 20.25Q13 21 12.25 20.5C9.5 18.5 9.75 15.5 12 15.5L8.75 11.75Q8.25 11.25 8.75 10.75L11.25 8L9 4.25Q8.75 3.25 9.5 3.5z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M9.5 3.5L15 9.25Q15.5 9.75 15 10.25L12.25 13L15.5 16.75Q16 17.5 15 17.25C12.75 16.75 11.25 17.75 12.75 20.25Q13 21 12.25 20.5C9.5 18.5 9.75 15.5 12 15.5L8.75 11.75Q8.25 11.25 8.75 10.75L11.25 8L9 4.25Q8.75 3.25 9.5 3.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.5 3.5L15 9.25Q15.5 9.75 15 10.25L12.25 13L15.5 16.75Q16 17.5 15 17.25C12.75 16.75 11.25 17.75 12.75 20.25Q13 21 12.25 20.5C9.5 18.5 9.75 15.5 12 15.5L8.75 11.75Q8.25 11.25 8.75 10.75L11.25 8L9 4.25Q8.75 3.25 9.5 3.5z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
