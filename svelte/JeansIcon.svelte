<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.25L8 3.25Q6.5 3.25 6.33 4.74L4.61 19.76Q4.5 20.75 5.5 20.75L9 20.75Q10 20.75 10.18 19.77L11.91 10.49Q12 10 12.09 10.49L13.82 19.77Q14 20.75 15 20.75L18.5 20.75Q19.5 20.75 19.39 19.76L17.67 4.74Q17.5 3.25 16 3.25z'/><path d='M6.25 6.75h11.5M9.75 6.75c0 2-1.25 3.25-3.5 3.5M14.25 6.75c0 2 1.25 3.25 3.5 3.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 6.75h13' stroke-width='1.5'/><path d='M9.75 6.75c0 2-1.25 3.25-3.5 3.5M14.25 6.75c0 2 1.25 3.25 3.5 3.5' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.25L8 3.25Q6.5 3.25 6.33 4.74L4.61 19.76Q4.5 20.75 5.5 20.75L9 20.75Q10 20.75 10.18 19.77L11.91 10.49Q12 10 12.09 10.49L13.82 19.77Q14 20.75 15 20.75L18.5 20.75Q19.5 20.75 19.39 19.76L17.67 4.74Q17.5 3.25 16 3.25z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 3.25L8 3.25Q6.5 3.25 6.33 4.74L4.61 19.76Q4.5 20.75 5.5 20.75L9 20.75Q10 20.75 10.18 19.77L11.91 10.49Q12 10 12.09 10.49L13.82 19.77Q14 20.75 15 20.75L18.5 20.75Q19.5 20.75 19.39 19.76L17.67 4.74Q17.5 3.25 16 3.25z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.25L8 3.25Q6.5 3.25 6.33 4.74L4.61 19.76Q4.5 20.75 5.5 20.75L9 20.75Q10 20.75 10.18 19.77L11.91 10.49Q12 10 12.09 10.49L13.82 19.77Q14 20.75 15 20.75L18.5 20.75Q19.5 20.75 19.39 19.76L17.67 4.74Q17.5 3.25 16 3.25z'/><path d='M6.25 6.75h11.5M9.75 6.75c0 2-1.25 3.25-3.5 3.5M14.25 6.75c0 2 1.25 3.25 3.5 3.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
