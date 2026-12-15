<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 16.6 5.39 12.82l3.54 -0.71 1.65 3.07-0.94 4.72h-4.72z'/><path d='M13.42 15.42 14.83 12.35l3.78 -0.24 1.89 3.3-1.65 4.48H14.36z'/><path d='M8.7 7.16 10.58 4.09H13.89l1.65 2.83-1.42 2.36H10.11z'/><path d='M5.39 12.82 7.75 16.13h2.83M14.83 12.35l1.89 3.07h3.78M10.58 4.09 12 6.92h3.54'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.39 12.82 7.75 16.13h2.83M14.83 12.35l1.89 3.07h3.78M10.58 4.09 12 6.92h3.54' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 16.6 5.39 12.82l3.54 -0.71 1.65 3.07-0.94 4.72h-4.72z'/><path d='M13.42 15.42 14.83 12.35l3.78 -0.24 1.89 3.3-1.65 4.48H14.36z'/><path d='M8.7 7.16 10.58 4.09H13.89l1.65 2.83-1.42 2.36H10.11z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 16.6 5.39 12.82l3.54 -0.71 1.65 3.07-0.94 4.72h-4.72z'/><path d='M13.42 15.42 14.83 12.35l3.78 -0.24 1.89 3.3-1.65 4.48H14.36z'/><path d='M8.7 7.16 10.58 4.09H13.89l1.65 2.83-1.42 2.36H10.11z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 16.6 5.39 12.82l3.54 -0.71 1.65 3.07-0.94 4.72h-4.72z'/><path d='M13.42 15.42 14.83 12.35l3.78 -0.24 1.89 3.3-1.65 4.48H14.36z'/><path d='M8.7 7.16 10.58 4.09H13.89l1.65 2.83-1.42 2.36H10.11z'/><path d='M5.39 12.82 7.75 16.13h2.83M14.83 12.35l1.89 3.07h3.78M10.58 4.09 12 6.92h3.54'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
