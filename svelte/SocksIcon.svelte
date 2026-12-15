<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 4Q8 2.75 9.25 2.75L13.75 2.75Q15 2.75 15 4L15 10.25Q15 11.75 16.23 12.61L17.54 13.53Q20 15.25 18.71 17.96L18.22 18.97Q17.25 21 15.21 20.06L11.41 18.32Q8 16.75 8 13z'/><path d='M8 6.5h7'/><path d='M15.5 15.5l-1.75 3.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 6.5h9' stroke-width='1.5'/><path d='M15.5 15.5l-1.75 3.5' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 4Q8 2.75 9.25 2.75L13.75 2.75Q15 2.75 15 4L15 10.25Q15 11.75 16.23 12.61L17.54 13.53Q20 15.25 18.71 17.96L18.22 18.97Q17.25 21 15.21 20.06L11.41 18.32Q8 16.75 8 13z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M8 4Q8 2.75 9.25 2.75L13.75 2.75Q15 2.75 15 4L15 10.25Q15 11.75 16.23 12.61L17.54 13.53Q20 15.25 18.71 17.96L18.22 18.97Q17.25 21 15.21 20.06L11.41 18.32Q8 16.75 8 13z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 4Q8 2.75 9.25 2.75L13.75 2.75Q15 2.75 15 4L15 10.25Q15 11.75 16.23 12.61L17.54 13.53Q20 15.25 18.71 17.96L18.22 18.97Q17.25 21 15.21 20.06L11.41 18.32Q8 16.75 8 13z'/><path d='M8 6.5h7'/><path d='M15.5 15.5l-1.75 3.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
