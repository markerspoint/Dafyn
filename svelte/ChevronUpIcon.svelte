<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.49 8.24L12 15.76L19.51 8.24' transform='rotate(180 12 12)'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.42 8.08Q5.78 7.72 6.13 8.08L11.65 13.59Q12 13.94 12.35 13.59L17.87 8.08Q18.22 7.72 18.58 8.08L19.42 8.92Q19.78 9.28 19.42 9.63L12.35 16.7Q12 17.06 11.65 16.7L4.58 9.63Q4.22 9.28 4.58 8.92Z' transform='rotate(180 12 12)'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.94 7.79Q5.32 7.41 5.7 7.79L11.62 13.71Q12 14.08 12.38 13.71L18.3 7.79Q18.68 7.41 19.06 7.79L19.97 8.69Q20.35 9.08 19.97 9.46L12.38 17.05Q12 17.43 11.62 17.05L4.03 9.46Q3.65 9.08 4.03 8.69Z' transform='rotate(180 12 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.49 8.24L12 15.76L19.51 8.24' transform='rotate(180 12 12)'/></g>", "color": "<g fill=\"#0ea5e9\" stroke=\"#0ea5e9\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.42 8.08Q5.78 7.72 6.13 8.08L11.65 13.59Q12 13.94 12.35 13.59L17.87 8.08Q18.22 7.72 18.58 8.08L19.42 8.92Q19.78 9.28 19.42 9.63L12.35 16.7Q12 17.06 11.65 16.7L4.58 9.63Q4.22 9.28 4.58 8.92Z' transform='rotate(180 12 12)'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.42 8.08Q5.78 7.72 6.13 8.08L11.65 13.59Q12 13.94 12.35 13.59L17.87 8.08Q18.22 7.72 18.58 8.08L19.42 8.92Q19.78 9.28 19.42 9.63L12.35 16.7Q12 17.06 11.65 16.7L4.58 9.63Q4.22 9.28 4.58 8.92Z' transform='rotate(180 12 12)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
