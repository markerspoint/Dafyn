<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.65 4.25h6.7A2.09 2.09 0 0 1 17.45 6.35v4.19l1.26 1.68v5.45A2.09 2.09 0 0 1 16.61 19.75h-9.22A2.09 2.09 0 0 1 5.3 17.66V12.21l1.26 -1.68V6.35A2.09 2.09 0 0 1 8.65 4.25z'/><rect x='8.86' y='6.76' width='6.28' height='4.19' rx='1.05'/><path d='M9.07 15.14h1.68'/><circle cx='14.51' cy='15.14' r='0.88' fill='currentColor' stroke='none'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.86' y='6.76' width='6.28' height='4.19' rx='1.05' fill='black'/><path d='M9.07 15.14h1.68'/><circle cx='14.51' cy='15.14' r='1.05' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.65 4.25h6.7A2.09 2.09 0 0 1 17.45 6.35v4.19l1.26 1.68v5.45A2.09 2.09 0 0 1 16.61 19.75h-9.22A2.09 2.09 0 0 1 5.3 17.66V12.21l1.26 -1.68V6.35A2.09 2.09 0 0 1 8.65 4.25z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M8.65 4.25h6.7A2.09 2.09 0 0 1 17.45 6.35v4.19l1.26 1.68v5.45A2.09 2.09 0 0 1 16.61 19.75h-9.22A2.09 2.09 0 0 1 5.3 17.66V12.21l1.26 -1.68V6.35A2.09 2.09 0 0 1 8.65 4.25z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.65 4.25h6.7A2.09 2.09 0 0 1 17.45 6.35v4.19l1.26 1.68v5.45A2.09 2.09 0 0 1 16.61 19.75h-9.22A2.09 2.09 0 0 1 5.3 17.66V12.21l1.26 -1.68V6.35A2.09 2.09 0 0 1 8.65 4.25z'/><rect x='8.86' y='6.76' width='6.28' height='4.19' rx='1.05'/><path d='M9.07 15.14h1.68'/><circle cx='14.51' cy='15.14' r='0.88' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
