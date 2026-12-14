<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.5 8.5Q2.5 3.5 7.5 3.5L16.75 3.5Q17.5 3.5 17.5 4.25L17.5 4.5Q17.5 5 18 5L20 5Q21 5 21 6L21 11Q21 12 20 12L18 12Q17.5 12 17.5 12.5L17.5 12.75Q17.5 13.5 16.75 13.5L12.75 13.5Q12 13.5 12.08 14.25L12.62 19.51Q12.75 20.75 11.5 20.75L9.75 20.75Q8.5 20.75 8.37 19.51L7.83 14.25Q7.75 13.5 7 13.5L5.12 13.5Q2.5 13.5 2.5 10.88z'/><circle cx='7.5' cy='8.5' r='2'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7.5' cy='8.5' r='2'/><path d='M7 13.5h5.75' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.5 8.5Q2.5 3.5 7.5 3.5L16.75 3.5Q17.5 3.5 17.5 4.25L17.5 4.5Q17.5 5 18 5L20 5Q21 5 21 6L21 11Q21 12 20 12L18 12Q17.5 12 17.5 12.5L17.5 12.75Q17.5 13.5 16.75 13.5L12.75 13.5Q12 13.5 12.08 14.25L12.62 19.51Q12.75 20.75 11.5 20.75L9.75 20.75Q8.5 20.75 8.37 19.51L7.83 14.25Q7.75 13.5 7 13.5L5.12 13.5Q2.5 13.5 2.5 10.88z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><path d='M2.5 8.5Q2.5 3.5 7.5 3.5L16.75 3.5Q17.5 3.5 17.5 4.25L17.5 4.5Q17.5 5 18 5L20 5Q21 5 21 6L21 11Q21 12 20 12L18 12Q17.5 12 17.5 12.5L17.5 12.75Q17.5 13.5 16.75 13.5L12.75 13.5Q12 13.5 12.08 14.25L12.62 19.51Q12.75 20.75 11.5 20.75L9.75 20.75Q8.5 20.75 8.37 19.51L7.83 14.25Q7.75 13.5 7 13.5L5.12 13.5Q2.5 13.5 2.5 10.88z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.5 8.5Q2.5 3.5 7.5 3.5L16.75 3.5Q17.5 3.5 17.5 4.25L17.5 4.5Q17.5 5 18 5L20 5Q21 5 21 6L21 11Q21 12 20 12L18 12Q17.5 12 17.5 12.5L17.5 12.75Q17.5 13.5 16.75 13.5L12.75 13.5Q12 13.5 12.08 14.25L12.62 19.51Q12.75 20.75 11.5 20.75L9.75 20.75Q8.5 20.75 8.37 19.51L7.83 14.25Q7.75 13.5 7 13.5L5.12 13.5Q2.5 13.5 2.5 10.88z'/><circle cx='7.5' cy='8.5' r='2'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
