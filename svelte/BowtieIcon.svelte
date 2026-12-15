<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.75 10 4.6 7.4Q3 6.6 3 8.4v7.2Q3 17.4 4.6 16.6L9.75 14'/><path d='M14.25 10l5.15-2.6Q21 6.6 21 8.4v7.2Q21 17.4 19.4 16.6L14.25 14'/><rect x='9.75' y='9' width='4.5' height='6' rx='1.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='9.75' y='9' width='4.5' height='6' rx='1.5' fill='black' stroke-width='4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 8.75Q3 6.75 4.81 7.6L10.09 10.08Q11 10.5 11 11.5L11 12.5Q11 13.5 10.09 13.92L4.81 16.4Q3 17.25 3 15.25z'/><path d='M21 8.75Q21 6.75 19.19 7.6L13.91 10.08Q13 10.5 13 11.5L13 12.5Q13 13.5 13.91 13.92L19.19 16.4Q21 17.25 21 15.25z'/><rect x='9.75' y='9' width='4.5' height='6' rx='1.5'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='9.75' y='9' width='4.5' height='6' rx='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3 8.75Q3 6.75 4.81 7.6L10.09 10.08Q11 10.5 11 11.5L11 12.5Q11 13.5 10.09 13.92L4.81 16.4Q3 17.25 3 15.25z'/><path d='M21 8.75Q21 6.75 19.19 7.6L13.91 10.08Q13 10.5 13 11.5L13 12.5Q13 13.5 13.91 13.92L19.19 16.4Q21 17.25 21 15.25z'/><rect x='9.75' y='9' width='4.5' height='6' rx='1.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.75 10 4.6 7.4Q3 6.6 3 8.4v7.2Q3 17.4 4.6 16.6L9.75 14'/><path d='M14.25 10l5.15-2.6Q21 6.6 21 8.4v7.2Q21 17.4 19.4 16.6L14.25 14'/><rect x='9.75' y='9' width='4.5' height='6' rx='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
