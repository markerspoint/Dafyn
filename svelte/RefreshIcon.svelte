<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.13 7.63Q18.43 8.31 17.69 8.39L13.57 8.82Q12.84 8.9 13.21 8.25L15.77 3.81Q16.14 3.17 16.44 3.85Z'/><path d='M5.81 13.66A6.41 6.41 0 0 1 15.21 6.45'/><path d='M18.13 7.63Q18.43 8.31 17.69 8.39L13.57 8.82Q12.84 8.9 13.21 8.25L15.77 3.81Q16.14 3.17 16.44 3.85Z' transform='rotate(180 12 12)'/><path d='M5.81 13.66A6.41 6.41 0 0 1 15.21 6.45' transform='rotate(180 12 12)'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.13 7.63Q18.43 8.31 17.69 8.39L13.57 8.82Q12.84 8.9 13.21 8.25L15.77 3.81Q16.14 3.17 16.44 3.85Z'/><path d='M18.13 7.63Q18.43 8.31 17.69 8.39L13.57 8.82Q12.84 8.9 13.21 8.25L15.77 3.81Q16.14 3.17 16.44 3.85Z' transform='rotate(180 12 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.81 13.66A6.41 6.41 0 0 1 15.21 6.45'/><path d='M5.81 13.66A6.41 6.41 0 0 1 15.21 6.45' transform='rotate(180 12 12)'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M18.13 7.63Q18.43 8.31 17.69 8.39L13.57 8.82Q12.84 8.9 13.21 8.25L15.77 3.81Q16.14 3.17 16.44 3.85Z'/><path d='M18.13 7.63Q18.43 8.31 17.69 8.39L13.57 8.82Q12.84 8.9 13.21 8.25L15.77 3.81Q16.14 3.17 16.44 3.85Z' transform='rotate(180 12 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.13 7.63Q18.43 8.31 17.69 8.39L13.57 8.82Q12.84 8.9 13.21 8.25L15.77 3.81Q16.14 3.17 16.44 3.85Z'/><path d='M5.81 13.66A6.41 6.41 0 0 1 15.21 6.45'/><path d='M18.13 7.63Q18.43 8.31 17.69 8.39L13.57 8.82Q12.84 8.9 13.21 8.25L15.77 3.81Q16.14 3.17 16.44 3.85Z' transform='rotate(180 12 12)'/><path d='M5.81 13.66A6.41 6.41 0 0 1 15.21 6.45' transform='rotate(180 12 12)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
