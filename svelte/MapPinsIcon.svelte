<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.22 20.1C8.73 20.1 8.28 19.86 7.99 19.45C5.46 15.94 3.5 13.25 3.5 10.72A5.71 5.71 0 0 1 14.93 10.72C14.93 13.25 12.97 15.94 10.45 19.45C10.16 19.86 9.71 20.1 9.22 20.1z'/><path d='M13.2 4.81A4.56 4.56 0 0 1 20.5 8.56c0 2.26 -1.54 4.56 -3.51 7.11-0.38 0.48 -1.06 0.53 -1.44 0.1'/><circle cx='9.22' cy='10.72' r='1.92'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.22' cy='10.72' r='1.92' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.22 20.1C8.73 20.1 8.28 19.86 7.99 19.45C5.46 15.94 3.5 13.25 3.5 10.72A5.71 5.71 0 0 1 14.93 10.72C14.93 13.25 12.97 15.94 10.45 19.45C10.16 19.86 9.71 20.1 9.22 20.1z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.2 4.81A4.56 4.56 0 0 1 20.5 8.56c0 2.26 -1.54 4.56 -3.51 7.11-0.38 0.48 -1.06 0.53 -1.44 0.1'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M9.22 20.1C8.73 20.1 8.28 19.86 7.99 19.45C5.46 15.94 3.5 13.25 3.5 10.72A5.71 5.71 0 0 1 14.93 10.72C14.93 13.25 12.97 15.94 10.45 19.45C10.16 19.86 9.71 20.1 9.22 20.1z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.22 20.1C8.73 20.1 8.28 19.86 7.99 19.45C5.46 15.94 3.5 13.25 3.5 10.72A5.71 5.71 0 0 1 14.93 10.72C14.93 13.25 12.97 15.94 10.45 19.45C10.16 19.86 9.71 20.1 9.22 20.1z'/><path d='M13.2 4.81A4.56 4.56 0 0 1 20.5 8.56c0 2.26 -1.54 4.56 -3.51 7.11-0.38 0.48 -1.06 0.53 -1.44 0.1'/><circle cx='9.22' cy='10.72' r='1.92'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
