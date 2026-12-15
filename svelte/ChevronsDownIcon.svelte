<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 5.25L12 11.25L19 5.25'/><path d='M5 12.75L12 18.75L19 12.75'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.39 4.79Q5.72 4.41 6.1 4.74L11.62 9.48Q12 9.8 12.38 9.48L17.9 4.74Q18.28 4.41 18.61 4.79L19.39 5.71Q19.72 6.09 19.34 6.41L12.38 12.37Q12 12.7 11.62 12.37L4.66 6.41Q4.28 6.09 4.61 5.71Z'/><path d='M5.39 12.29Q5.72 11.91 6.1 12.24L11.62 16.98Q12 17.3 12.38 16.98L17.9 12.24Q18.28 11.91 18.61 12.29L19.39 13.21Q19.72 13.59 19.34 13.91L12.38 19.87Q12 20.2 11.62 19.87L4.66 13.91Q4.28 13.59 4.61 13.21Z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.39 4.79Q5.72 4.41 6.1 4.74L11.62 9.48Q12 9.8 12.38 9.48L17.9 4.74Q18.28 4.41 18.61 4.79L19.39 5.71Q19.72 6.09 19.34 6.41L12.38 12.37Q12 12.7 11.62 12.37L4.66 6.41Q4.28 6.09 4.61 5.71Z'/><path d='M5.39 12.29Q5.72 11.91 6.1 12.24L11.62 16.98Q12 17.3 12.38 16.98L17.9 12.24Q18.28 11.91 18.61 12.29L19.39 13.21Q19.72 13.59 19.34 13.91L12.38 19.87Q12 20.2 11.62 19.87L4.66 13.91Q4.28 13.59 4.61 13.21Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 5.25L12 11.25L19 5.25'/><path d='M5 12.75L12 18.75L19 12.75'/></g>", "color": "<g fill=\"#8b5cf6\" stroke=\"#8b5cf6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.39 4.79Q5.72 4.41 6.1 4.74L11.62 9.48Q12 9.8 12.38 9.48L17.9 4.74Q18.28 4.41 18.61 4.79L19.39 5.71Q19.72 6.09 19.34 6.41L12.38 12.37Q12 12.7 11.62 12.37L4.66 6.41Q4.28 6.09 4.61 5.71Z'/><path d='M5.39 12.29Q5.72 11.91 6.1 12.24L11.62 16.98Q12 17.3 12.38 16.98L17.9 12.24Q18.28 11.91 18.61 12.29L19.39 13.21Q19.72 13.59 19.34 13.91L12.38 19.87Q12 20.2 11.62 19.87L4.66 13.91Q4.28 13.59 4.61 13.21Z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
