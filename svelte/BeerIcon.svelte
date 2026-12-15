<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.18 9.85V7.43a2.42 2.42 0 0 1 3.7 -2.07 2.64 2.64 0 0 1 4.49 0.31A1.98 1.98 0 0 1 15.3 7.65V17.55a2.2 2.2 0 0 1 -2.2 2.2H7.38A2.2 2.2 0 0 1 5.18 17.55z'/><path d='M15.3 10.51h1.32a2.2 2.2 0 0 1 2.2 2.2v1.76a2.2 2.2 0 0 1 -2.2 2.2h-1.32'/><path d='M5.18 9.85h10.12M8.7 12.93v3.74M11.78 12.93v3.74'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.74 9.85h11' stroke-width='1.6'/><path d='M8.7 12.93v3.74M11.78 12.93v3.74' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.18 9.85V7.43a2.42 2.42 0 0 1 3.7 -2.07 2.64 2.64 0 0 1 4.49 0.31A1.98 1.98 0 0 1 15.3 7.65V17.55a2.2 2.2 0 0 1 -2.2 2.2H7.38A2.2 2.2 0 0 1 5.18 17.55z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.3 10.51h1.32a2.2 2.2 0 0 1 2.2 2.2v1.76a2.2 2.2 0 0 1 -2.2 2.2h-1.32'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.18 9.85V7.43a2.42 2.42 0 0 1 3.7 -2.07 2.64 2.64 0 0 1 4.49 0.31A1.98 1.98 0 0 1 15.3 7.65V17.55a2.2 2.2 0 0 1 -2.2 2.2H7.38A2.2 2.2 0 0 1 5.18 17.55z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.18 9.85V7.43a2.42 2.42 0 0 1 3.7 -2.07 2.64 2.64 0 0 1 4.49 0.31A1.98 1.98 0 0 1 15.3 7.65V17.55a2.2 2.2 0 0 1 -2.2 2.2H7.38A2.2 2.2 0 0 1 5.18 17.55z'/><path d='M15.3 10.51h1.32a2.2 2.2 0 0 1 2.2 2.2v1.76a2.2 2.2 0 0 1 -2.2 2.2h-1.32'/><path d='M5.18 9.85h10.12M8.7 12.93v3.74M11.78 12.93v3.74'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
