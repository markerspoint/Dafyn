<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 19L3.5 17.5Q3.5 16.5 4.5 16.5L7.15 16.5Q7.75 16.5 7.75 15.9L7.75 13.5Q7.75 12.5 8.75 12.5L11.4 12.5Q12 12.5 12 11.9L12 9.5Q12 8.5 13 8.5L15.65 8.5Q16.25 8.5 16.25 7.9L16.25 5.5Q16.25 4.5 17.25 4.5L19 4.5Q20.5 4.5 20.5 6L20.5 19Q20.5 20.5 19 20.5L5 20.5Q3.5 20.5 3.5 19z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 19L3.5 17.5Q3.5 16.5 4.5 16.5L7.15 16.5Q7.75 16.5 7.75 15.9L7.75 13.5Q7.75 12.5 8.75 12.5L11.4 12.5Q12 12.5 12 11.9L12 9.5Q12 8.5 13 8.5L15.65 8.5Q16.25 8.5 16.25 7.9L16.25 5.5Q16.25 4.5 17.25 4.5L19 4.5Q20.5 4.5 20.5 6L20.5 19Q20.5 20.5 19 20.5L5 20.5Q3.5 20.5 3.5 19z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 19L3.5 17.5Q3.5 16.5 4.5 16.5L7.15 16.5Q7.75 16.5 7.75 15.9L7.75 13.5Q7.75 12.5 8.75 12.5L11.4 12.5Q12 12.5 12 11.9L12 9.5Q12 8.5 13 8.5L15.65 8.5Q16.25 8.5 16.25 7.9L16.25 5.5Q16.25 4.5 17.25 4.5L19 4.5Q20.5 4.5 20.5 6L20.5 19Q20.5 20.5 19 20.5L5 20.5Q3.5 20.5 3.5 19z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 19L3.5 17.5Q3.5 16.5 4.5 16.5L7.15 16.5Q7.75 16.5 7.75 15.9L7.75 13.5Q7.75 12.5 8.75 12.5L11.4 12.5Q12 12.5 12 11.9L12 9.5Q12 8.5 13 8.5L15.65 8.5Q16.25 8.5 16.25 7.9L16.25 5.5Q16.25 4.5 17.25 4.5L19 4.5Q20.5 4.5 20.5 6L20.5 19Q20.5 20.5 19 20.5L5 20.5Q3.5 20.5 3.5 19z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
