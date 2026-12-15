<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 16.48H6.81A3.31 3.31 0 0 1 3.5 13.18v-5.67A3.31 3.31 0 0 1 6.81 4.2h10.39A3.31 3.31 0 0 1 20.5 7.51v5.67a3.31 3.31 0 0 1 -1.42 2.71'/><circle cx='15.31' cy='12.7' r='2.36'/><path d='M13.65 15.07v4.72l1.65 -1.18 1.65 1.18v-4.72'/><path d='M7.28 8.45h6.61M7.28 11.76h2.83'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='15.31' cy='12.7' r='2.36' stroke-width='1.5'/><path d='M7.28 8.45h6.61M7.28 11.76h2.83'/><path d='M12.47 17.19h1.18M16.96 17.19h1.18' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 7.51A3.31 3.31 0 0 1 6.81 4.2h10.39A3.31 3.31 0 0 1 20.5 7.51v5.67A3.31 3.31 0 0 1 17.19 16.48h-10.39A3.31 3.31 0 0 1 3.5 13.18z'/><path d='M13.65 15.07v4.72l1.65 -1.18 1.65 1.18v-4.72z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 7.51A3.31 3.31 0 0 1 6.81 4.2h10.39A3.31 3.31 0 0 1 20.5 7.51v5.67A3.31 3.31 0 0 1 17.19 16.48h-10.39A3.31 3.31 0 0 1 3.5 13.18z'/><path d='M13.65 15.07v4.72l1.65 -1.18 1.65 1.18v-4.72z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 16.48H6.81A3.31 3.31 0 0 1 3.5 13.18v-5.67A3.31 3.31 0 0 1 6.81 4.2h10.39A3.31 3.31 0 0 1 20.5 7.51v5.67a3.31 3.31 0 0 1 -1.42 2.71'/><circle cx='15.31' cy='12.7' r='2.36'/><path d='M13.65 15.07v4.72l1.65 -1.18 1.65 1.18v-4.72'/><path d='M7.28 8.45h6.61M7.28 11.76h2.83'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
