<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.94 6.33L15.13 8.27Q15.5 8.6 15.5 8.1L15.5 6Q15.5 5.25 16.25 5.25L17.5 5.25Q18.25 5.25 18.25 6L18.25 10.55Q18.25 11.05 18.62 11.39L20.76 13.33Q21.5 14 20.84 14.75L20.16 15.5Q19.5 16.25 18.76 15.58L12.74 10.17Q12 9.5 11.26 10.17L5.24 15.58Q4.5 16.25 3.84 15.5L3.16 14.75Q2.5 14 3.25 13.33L11.07 6.33Q12 5.5 12.94 6.33z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.94 6.33L15.13 8.27Q15.5 8.6 15.5 8.1L15.5 6Q15.5 5.25 16.25 5.25L17.5 5.25Q18.25 5.25 18.25 6L18.25 10.55Q18.25 11.05 18.62 11.39L20.76 13.33Q21.5 14 20.84 14.75L20.16 15.5Q19.5 16.25 18.76 15.58L12.74 10.17Q12 9.5 11.26 10.17L5.24 15.58Q4.5 16.25 3.84 15.5L3.16 14.75Q2.5 14 3.25 13.33L11.07 6.33Q12 5.5 12.94 6.33z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12.94 6.33L15.13 8.27Q15.5 8.6 15.5 8.1L15.5 6Q15.5 5.25 16.25 5.25L17.5 5.25Q18.25 5.25 18.25 6L18.25 10.55Q18.25 11.05 18.62 11.39L20.76 13.33Q21.5 14 20.84 14.75L20.16 15.5Q19.5 16.25 18.76 15.58L12.74 10.17Q12 9.5 11.26 10.17L5.24 15.58Q4.5 16.25 3.84 15.5L3.16 14.75Q2.5 14 3.25 13.33L11.07 6.33Q12 5.5 12.94 6.33z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.94 6.33L15.13 8.27Q15.5 8.6 15.5 8.1L15.5 6Q15.5 5.25 16.25 5.25L17.5 5.25Q18.25 5.25 18.25 6L18.25 10.55Q18.25 11.05 18.62 11.39L20.76 13.33Q21.5 14 20.84 14.75L20.16 15.5Q19.5 16.25 18.76 15.58L12.74 10.17Q12 9.5 11.26 10.17L5.24 15.58Q4.5 16.25 3.84 15.5L3.16 14.75Q2.5 14 3.25 13.33L11.07 6.33Q12 5.5 12.94 6.33z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
