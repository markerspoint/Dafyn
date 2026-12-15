<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.3 3.74h3.4l6.8 16.51H10.3z'/><path d='M3.5 8.6q1.7 -1.46 3.4 0M3.5 12.97q1.7 -1.46 3.4 0M3.5 17.34q1.7 -1.46 3.4 0'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M14.86 11.37 12.14 15.11 14.18 15.11 13.5 17.49 16.22 13.75 14.18 13.75z'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M10.3 3.74h3.4l6.8 16.51H10.3z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.86 11.37 12.14 15.11 14.18 15.11 13.5 17.49 16.22 13.75 14.18 13.75z' fill='black' stroke-width='1.25'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.3 3.74h3.4l6.8 16.51H10.3z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8.6q1.7 -1.46 3.4 0M3.5 12.97q1.7 -1.46 3.4 0M3.5 17.34q1.7 -1.46 3.4 0'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M10.3 3.74h3.4l6.8 16.51H10.3z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.3 3.74h3.4l6.8 16.51H10.3z'/><path d='M14.86 11.37 12.14 15.11 14.18 15.11 13.5 17.49 16.22 13.75 14.18 13.75z'/><path d='M3.5 8.6q1.7 -1.46 3.4 0M3.5 12.97q1.7 -1.46 3.4 0M3.5 17.34q1.7 -1.46 3.4 0'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
