<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 18.5L3.5 17Q3.5 16 4.5 16L7.15 16Q7.75 16 7.75 15.4L7.75 13Q7.75 12 8.75 12L11.4 12Q12 12 12 11.4L12 9Q12 8 13 8L15.65 8Q16.25 8 16.25 7.4L16.25 5Q16.25 4 17.25 4L19 4Q20.5 4 20.5 5.5L20.5 18.5Q20.5 20 19 20L5 20Q3.5 20 3.5 18.5z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 18.5L3.5 17Q3.5 16 4.5 16L7.15 16Q7.75 16 7.75 15.4L7.75 13Q7.75 12 8.75 12L11.4 12Q12 12 12 11.4L12 9Q12 8 13 8L15.65 8Q16.25 8 16.25 7.4L16.25 5Q16.25 4 17.25 4L19 4Q20.5 4 20.5 5.5L20.5 18.5Q20.5 20 19 20L5 20Q3.5 20 3.5 18.5z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 18.5L3.5 17Q3.5 16 4.5 16L7.15 16Q7.75 16 7.75 15.4L7.75 13Q7.75 12 8.75 12L11.4 12Q12 12 12 11.4L12 9Q12 8 13 8L15.65 8Q16.25 8 16.25 7.4L16.25 5Q16.25 4 17.25 4L19 4Q20.5 4 20.5 5.5L20.5 18.5Q20.5 20 19 20L5 20Q3.5 20 3.5 18.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 18.5L3.5 17Q3.5 16 4.5 16L7.15 16Q7.75 16 7.75 15.4L7.75 13Q7.75 12 8.75 12L11.4 12Q12 12 12 11.4L12 9Q12 8 13 8L15.65 8Q16.25 8 16.25 7.4L16.25 5Q16.25 4 17.25 4L19 4Q20.5 4 20.5 5.5L20.5 18.5Q20.5 20 19 20L5 20Q3.5 20 3.5 18.5z'/></g>", "color": "<g fill=\"#0ea5e9\" stroke=\"#0ea5e9\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 18.5L3.5 17Q3.5 16 4.5 16L7.15 16Q7.75 16 7.75 15.4L7.75 13Q7.75 12 8.75 12L11.4 12Q12 12 12 11.4L12 9Q12 8 13 8L15.65 8Q16.25 8 16.25 7.4L16.25 5Q16.25 4 17.25 4L19 4Q20.5 4 20.5 5.5L20.5 18.5Q20.5 20 19 20L5 20Q3.5 20 3.5 18.5z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
