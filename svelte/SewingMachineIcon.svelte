<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 5.75Q3.5 3.75 5.5 3.75L18.25 3.75Q20.25 3.75 20.25 5.75L20.25 17L14.75 17L14.75 10.25Q14.75 9.25 13.75 9.25L9 9.25Q8 9.25 8 10.25L8 11Q8 12 7 12L4.5 12Q3.5 12 3.5 11z'/><rect x='2.75' y='17' width='18.5' height='3.75' rx='1.75'/><path d='M5.75 12v3.25'/><circle cx='17.5' cy='6.5' r='1.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2 17h20' stroke-width='1.5'/><circle cx='17.5' cy='6.5' r='1.25' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 5.75Q3.5 3.75 5.5 3.75L18.25 3.75Q20.25 3.75 20.25 5.75L20.25 17L14.75 17L14.75 10.25Q14.75 9.25 13.75 9.25L9 9.25Q8 9.25 8 10.25L8 11Q8 12 7 12L4.5 12Q3.5 12 3.5 11z'/><rect x='2.75' y='17' width='18.5' height='3.75' rx='1.75'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.75 12v3.25'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 5.75Q3.5 3.75 5.5 3.75L18.25 3.75Q20.25 3.75 20.25 5.75L20.25 17L14.75 17L14.75 10.25Q14.75 9.25 13.75 9.25L9 9.25Q8 9.25 8 10.25L8 11Q8 12 7 12L4.5 12Q3.5 12 3.5 11z'/><rect x='2.75' y='17' width='18.5' height='3.75' rx='1.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 5.75Q3.5 3.75 5.5 3.75L18.25 3.75Q20.25 3.75 20.25 5.75L20.25 17L14.75 17L14.75 10.25Q14.75 9.25 13.75 9.25L9 9.25Q8 9.25 8 10.25L8 11Q8 12 7 12L4.5 12Q3.5 12 3.5 11z'/><rect x='2.75' y='17' width='18.5' height='3.75' rx='1.75'/><path d='M5.75 12v3.25'/><circle cx='17.5' cy='6.5' r='1.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
