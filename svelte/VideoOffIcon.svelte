<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='5.75' width='12.5' height='12.5' rx='3.75'/><path d='M16.29 9.66L19.96 7.59Q21 7 21 8.2L21 15.8Q21 17 19.96 16.41L16.29 14.34Q15.25 13.75 15.25 12.55L15.25 11.45Q15.25 10.25 16.29 9.66z'/><path d='M4 4l16 16'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 4l16 16' stroke-width='4.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='5.75' width='12.5' height='12.5' rx='3.75'/><path d='M16.29 9.66L19.96 7.59Q21 7 21 8.2L21 15.8Q21 17 19.96 16.41L16.29 14.34Q15.25 13.75 15.25 12.55L15.25 11.45Q15.25 10.25 16.29 9.66z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 4l16 16'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='2.75' y='5.75' width='12.5' height='12.5' rx='3.75'/><path d='M16.29 9.66L19.96 7.59Q21 7 21 8.2L21 15.8Q21 17 19.96 16.41L16.29 14.34Q15.25 13.75 15.25 12.55L15.25 11.45Q15.25 10.25 16.29 9.66z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='5.75' width='12.5' height='12.5' rx='3.75'/><path d='M16.29 9.66L19.96 7.59Q21 7 21 8.2L21 15.8Q21 17 19.96 16.41L16.29 14.34Q15.25 13.75 15.25 12.55L15.25 11.45Q15.25 10.25 16.29 9.66z'/><path d='M4 4l16 16'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
