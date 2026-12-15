<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.88 18.98L2.88 17.37Q2.88 16.29 3.95 16.29L6.79 16.29Q7.44 16.29 7.44 15.65L7.44 13.07Q7.44 12 8.51 12L11.36 12Q12 12 12 11.36L12 8.78Q12 7.71 13.07 7.71L15.92 7.71Q16.56 7.71 16.56 7.06L16.56 4.49Q16.56 3.41 17.64 3.41L19.51 3.41Q21.12 3.41 21.12 5.02L21.12 18.98Q21.12 20.59 19.51 20.59L4.49 20.59Q2.88 20.59 2.88 18.98z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 18.5L3.5 17Q3.5 16 4.5 16L7.15 16Q7.75 16 7.75 15.4L7.75 13Q7.75 12 8.75 12L11.4 12Q12 12 12 11.4L12 9Q12 8 13 8L15.65 8Q16.25 8 16.25 7.4L16.25 5Q16.25 4 17.25 4L19 4Q20.5 4 20.5 5.5L20.5 18.5Q20.5 20 19 20L5 20Q3.5 20 3.5 18.5z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M2.88 18.98L2.88 17.37Q2.88 16.29 3.95 16.29L6.79 16.29Q7.44 16.29 7.44 15.65L7.44 13.07Q7.44 12 8.51 12L11.36 12Q12 12 12 11.36L12 8.78Q12 7.71 13.07 7.71L15.92 7.71Q16.56 7.71 16.56 7.06L16.56 4.49Q16.56 3.41 17.64 3.41L19.51 3.41Q21.12 3.41 21.12 5.02L21.12 18.98Q21.12 20.59 19.51 20.59L4.49 20.59Q2.88 20.59 2.88 18.98z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.88 18.98L2.88 17.37Q2.88 16.29 3.95 16.29L6.79 16.29Q7.44 16.29 7.44 15.65L7.44 13.07Q7.44 12 8.51 12L11.36 12Q12 12 12 11.36L12 8.78Q12 7.71 13.07 7.71L15.92 7.71Q16.56 7.71 16.56 7.06L16.56 4.49Q16.56 3.41 17.64 3.41L19.51 3.41Q21.12 3.41 21.12 5.02L21.12 18.98Q21.12 20.59 19.51 20.59L4.49 20.59Q2.88 20.59 2.88 18.98z'/></g>", "color": "<g fill=\"#0ea5e9\" stroke=\"#0ea5e9\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 18.5L3.5 17Q3.5 16 4.5 16L7.15 16Q7.75 16 7.75 15.4L7.75 13Q7.75 12 8.75 12L11.4 12Q12 12 12 11.4L12 9Q12 8 13 8L15.65 8Q16.25 8 16.25 7.4L16.25 5Q16.25 4 17.25 4L19 4Q20.5 4 20.5 5.5L20.5 18.5Q20.5 20 19 20L5 20Q3.5 20 3.5 18.5z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
