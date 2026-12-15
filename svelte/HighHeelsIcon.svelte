<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8.25Q3.5 7.25 4.19 7.98L5.94 9.82Q8 12 10.83 13.01L12.65 13.66Q15 14.5 17.26 15.58L19.4 16.6Q20.75 17.25 20.75 18.75L20.75 19.25Q20.75 20.25 19.75 20.25L16.5 20.25Q15 20.25 13.82 19.33L10.04 16.37Q9.25 15.75 8.25 15.62L7.75 15.56Q7.25 15.5 7.2 16L6.8 20.25Q6.75 20.75 6.25 20.75L5.5 20.75Q5 20.75 4.9 20.26L3.69 13.98Q3.5 13 3.5 12z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8.25Q3.5 7.25 4.19 7.98L5.94 9.82Q8 12 10.83 13.01L12.65 13.66Q15 14.5 17.26 15.58L19.4 16.6Q20.75 17.25 20.75 18.75L20.75 19.25Q20.75 20.25 19.75 20.25L16.5 20.25Q15 20.25 13.82 19.33L10.04 16.37Q9.25 15.75 8.25 15.62L7.75 15.56Q7.25 15.5 7.2 16L6.8 20.25Q6.75 20.75 6.25 20.75L5.5 20.75Q5 20.75 4.9 20.26L3.69 13.98Q3.5 13 3.5 12z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 8.25Q3.5 7.25 4.19 7.98L5.94 9.82Q8 12 10.83 13.01L12.65 13.66Q15 14.5 17.26 15.58L19.4 16.6Q20.75 17.25 20.75 18.75L20.75 19.25Q20.75 20.25 19.75 20.25L16.5 20.25Q15 20.25 13.82 19.33L10.04 16.37Q9.25 15.75 8.25 15.62L7.75 15.56Q7.25 15.5 7.2 16L6.8 20.25Q6.75 20.75 6.25 20.75L5.5 20.75Q5 20.75 4.9 20.26L3.69 13.98Q3.5 13 3.5 12z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8.25Q3.5 7.25 4.19 7.98L5.94 9.82Q8 12 10.83 13.01L12.65 13.66Q15 14.5 17.26 15.58L19.4 16.6Q20.75 17.25 20.75 18.75L20.75 19.25Q20.75 20.25 19.75 20.25L16.5 20.25Q15 20.25 13.82 19.33L10.04 16.37Q9.25 15.75 8.25 15.62L7.75 15.56Q7.25 15.5 7.2 16L6.8 20.25Q6.75 20.75 6.25 20.75L5.5 20.75Q5 20.75 4.9 20.26L3.69 13.98Q3.5 13 3.5 12z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
