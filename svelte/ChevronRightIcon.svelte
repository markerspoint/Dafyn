<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 8.5L12 15.5L19 8.5' transform='rotate(270 12 12)'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.42 8.08Q5.78 7.72 6.13 8.08L11.65 13.59Q12 13.94 12.35 13.59L17.87 8.08Q18.22 7.72 18.58 8.08L19.42 8.92Q19.78 9.28 19.42 9.63L12.35 16.7Q12 17.06 11.65 16.7L4.58 9.63Q4.22 9.28 4.58 8.92Z' transform='rotate(270 12 12)'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.42 8.08Q5.78 7.72 6.13 8.08L11.65 13.59Q12 13.94 12.35 13.59L17.87 8.08Q18.22 7.72 18.58 8.08L19.42 8.92Q19.78 9.28 19.42 9.63L12.35 16.7Q12 17.06 11.65 16.7L4.58 9.63Q4.22 9.28 4.58 8.92Z' transform='rotate(270 12 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 8.5L12 15.5L19 8.5' transform='rotate(270 12 12)'/></g>", "color": "<g fill=\"#22c55e\" stroke=\"#22c55e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.42 8.08Q5.78 7.72 6.13 8.08L11.65 13.59Q12 13.94 12.35 13.59L17.87 8.08Q18.22 7.72 18.58 8.08L19.42 8.92Q19.78 9.28 19.42 9.63L12.35 16.7Q12 17.06 11.65 16.7L4.58 9.63Q4.22 9.28 4.58 8.92Z' transform='rotate(270 12 12)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
