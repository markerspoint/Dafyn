<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.31 12.08A3.41 3.41 0 0 1 12.5 9.18'/><path d='M9.18 4.26v0.91M3.5 9.95h0.91M5.16 5.92l0.63 0.63M13.2 5.92l-0.63 0.63'/><path d='M8.96 19.73H16.92A3.41 3.41 0 0 0 17.28 12.92A4.32 4.32 0 0 0 8.75 14.28A2.73 2.73 0 0 0 8.96 19.73z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.96 19.73H16.92A3.41 3.41 0 0 0 17.28 12.92A4.32 4.32 0 0 0 8.75 14.28A2.73 2.73 0 0 0 8.96 19.73z' stroke-width='4' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.18' cy='9.95' r='3.41'/><path d='M8.96 19.73H16.92A3.41 3.41 0 0 0 17.28 12.92A4.32 4.32 0 0 0 8.75 14.28A2.73 2.73 0 0 0 8.96 19.73z'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.96 19.73H16.92A3.41 3.41 0 0 0 17.28 12.92A4.32 4.32 0 0 0 8.75 14.28A2.73 2.73 0 0 0 8.96 19.73z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.18 4.26v0.91M3.5 9.95h0.91M5.16 5.92l0.63 0.63M13.2 5.92l-0.63 0.63'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='9.18' cy='9.95' r='3.41'/><path d='M8.96 19.73H16.92A3.41 3.41 0 0 0 17.28 12.92A4.32 4.32 0 0 0 8.75 14.28A2.73 2.73 0 0 0 8.96 19.73z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.31 12.08A3.41 3.41 0 0 1 12.5 9.18'/><path d='M9.18 4.26v0.91M3.5 9.95h0.91M5.16 5.92l0.63 0.63M13.2 5.92l-0.63 0.63'/><path d='M8.96 19.73H16.92A3.41 3.41 0 0 0 17.28 12.92A4.32 4.32 0 0 0 8.75 14.28A2.73 2.73 0 0 0 8.96 19.73z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
