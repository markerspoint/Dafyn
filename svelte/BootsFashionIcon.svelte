<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.97 4Q5 2.75 6.25 2.75L11 2.75Q12.25 2.75 12.25 4L12.25 10.25Q12.25 12.75 14.63 13.51L16.71 14.18Q18.5 14.75 19.62 16.25L19.85 16.55Q20.75 17.75 20.75 19.25L20.75 19.75Q20.75 20.75 19.75 20.75L5.5 20.75Q4.5 20.75 4.53 19.75L4.75 12z'/><path d='M5 6.25h7.25'/><path d='M4.75 18h16'/><path d='M8.5 18v2.75'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 6.25h9' stroke-width='1.5'/><path d='M4 18h17.5' stroke-width='1.5'/><path d='M8.5 18v3' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.97 4Q5 2.75 6.25 2.75L11 2.75Q12.25 2.75 12.25 4L12.25 10.25Q12.25 12.75 14.63 13.51L16.71 14.18Q18.5 14.75 19.62 16.25L19.85 16.55Q20.75 17.75 20.75 19.25L20.75 19.75Q20.75 20.75 19.75 20.75L5.5 20.75Q4.5 20.75 4.53 19.75L4.75 12z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.97 4Q5 2.75 6.25 2.75L11 2.75Q12.25 2.75 12.25 4L12.25 10.25Q12.25 12.75 14.63 13.51L16.71 14.18Q18.5 14.75 19.62 16.25L19.85 16.55Q20.75 17.75 20.75 19.25L20.75 19.75Q20.75 20.75 19.75 20.75L5.5 20.75Q4.5 20.75 4.53 19.75L4.75 12z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.97 4Q5 2.75 6.25 2.75L11 2.75Q12.25 2.75 12.25 4L12.25 10.25Q12.25 12.75 14.63 13.51L16.71 14.18Q18.5 14.75 19.62 16.25L19.85 16.55Q20.75 17.75 20.75 19.25L20.75 19.75Q20.75 20.75 19.75 20.75L5.5 20.75Q4.5 20.75 4.53 19.75L4.75 12z'/><path d='M5 6.25h7.25'/><path d='M4.75 18h16'/><path d='M8.5 18v2.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
