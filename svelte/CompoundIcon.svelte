<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10 20.5H7a3.5 3.5 0 0 1-3.5-3.5V7A3.5 3.5 0 0 1 7 3.5h10A3.5 3.5 0 0 1 20.5 7v10a3.5 3.5 0 0 1-3.5 3.5h-3'/><path d='M6.75 15.75L6.75 11.5Q6.75 10.5 7.46 9.79L9.04 8.21Q9.75 7.5 10.46 8.21L12.04 9.79Q12.75 10.5 12.75 11.5L12.75 15.75Q12.75 17 11.5 17L8 17Q6.75 17 6.75 15.75z'/><rect x='14.75' y='10' width='2.75' height='7' rx='1.25'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.75 15.75L6.75 11.5Q6.75 10.5 7.46 9.79L9.04 8.21Q9.75 7.5 10.46 8.21L12.04 9.79Q12.75 10.5 12.75 11.5L12.75 15.75Q12.75 17 11.5 17L8 17Q6.75 17 6.75 15.75z'/><rect x='14.75' y='10' width='2.75' height='7' rx='1.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10 20.5H7a3.5 3.5 0 0 1-3.5-3.5V7A3.5 3.5 0 0 1 7 3.5h10A3.5 3.5 0 0 1 20.5 7v10a3.5 3.5 0 0 1-3.5 3.5h-3'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.75 15.75L6.75 11.5Q6.75 10.5 7.46 9.79L9.04 8.21Q9.75 7.5 10.46 8.21L12.04 9.79Q12.75 10.5 12.75 11.5L12.75 15.75Q12.75 17 11.5 17L8 17Q6.75 17 6.75 15.75z'/><rect x='14.75' y='10' width='2.75' height='7' rx='1.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10 20.5H7a3.5 3.5 0 0 1-3.5-3.5V7A3.5 3.5 0 0 1 7 3.5h10A3.5 3.5 0 0 1 20.5 7v10a3.5 3.5 0 0 1-3.5 3.5h-3'/><path d='M6.75 15.75L6.75 11.5Q6.75 10.5 7.46 9.79L9.04 8.21Q9.75 7.5 10.46 8.21L12.04 9.79Q12.75 10.5 12.75 11.5L12.75 15.75Q12.75 17 11.5 17L8 17Q6.75 17 6.75 15.75z'/><rect x='14.75' y='10' width='2.75' height='7' rx='1.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
