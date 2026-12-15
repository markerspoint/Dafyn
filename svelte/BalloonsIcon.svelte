<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.41 11.94A4.14 4.82 0 1 1 12.58 6.75'/><ellipse cx='15.34' cy='10.39' rx='4.14' ry='4.82'/><path d='M8.67 13.15v0.46c0 2.76 3.22 3.68 3.45 6.89M15.34 15.22c0 2.3 -2.99 2.76 -3.22 5.28'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><ellipse cx='8.67' cy='8.32' rx='4.14' ry='4.82'/><ellipse cx='15.34' cy='10.39' rx='4.14' ry='4.82'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='15.34' cy='10.39' rx='4.14' ry='4.82' stroke-width='4' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='8.67' cy='8.32' rx='4.14' ry='4.82'/><ellipse cx='15.34' cy='10.39' rx='4.14' ry='4.82'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='15.34' cy='10.39' rx='4.14' ry='4.82'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.67 13.15v0.46c0 2.76 3.22 3.68 3.45 6.89M15.34 15.22c0 2.3 -2.99 2.76 -3.22 5.28'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><ellipse cx='8.67' cy='8.32' rx='4.14' ry='4.82'/><ellipse cx='15.34' cy='10.39' rx='4.14' ry='4.82'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.41 11.94A4.14 4.82 0 1 1 12.58 6.75'/><ellipse cx='15.34' cy='10.39' rx='4.14' ry='4.82'/><path d='M8.67 13.15v0.46c0 2.76 3.22 3.68 3.45 6.89M15.34 15.22c0 2.3 -2.99 2.76 -3.22 5.28'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
