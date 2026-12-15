<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 13.77A7.6 7.6 0 0 1 18.71 13.77H15.13A4.03 4.03 0 0 0 7.08 13.77z'/><path d='M5.29 13.77a5.81 5.81 0 0 1 11.63 0'/><path d='M13.34 17.79h4.92a2.24 2.24 0 0 0 0.4 -4.44 3.35 3.35 0 0 0 -6.4 -0.81A2.64 2.64 0 0 0 13.34 17.79z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.29 13.77a5.81 5.81 0 0 1 11.63 0' stroke-width='1.6'/><path d='M13.34 17.79h4.92a2.24 2.24 0 0 0 0.4 -4.44 3.35 3.35 0 0 0 -6.4 -0.81A2.64 2.64 0 0 0 13.34 17.79z' stroke-width='4' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 13.77A7.6 7.6 0 0 1 18.71 13.77H15.13A4.03 4.03 0 0 0 7.08 13.77z'/><path d='M13.34 17.79h4.92a2.24 2.24 0 0 0 0.4 -4.44 3.35 3.35 0 0 0 -6.4 -0.81A2.64 2.64 0 0 0 13.34 17.79z'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.34 17.79h4.92a2.24 2.24 0 0 0 0.4 -4.44 3.35 3.35 0 0 0 -6.4 -0.81A2.64 2.64 0 0 0 13.34 17.79z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 13.77A7.6 7.6 0 0 1 18.71 13.77H15.13A4.03 4.03 0 0 0 7.08 13.77z'/><path d='M13.34 17.79h4.92a2.24 2.24 0 0 0 0.4 -4.44 3.35 3.35 0 0 0 -6.4 -0.81A2.64 2.64 0 0 0 13.34 17.79z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 13.77A7.6 7.6 0 0 1 18.71 13.77H15.13A4.03 4.03 0 0 0 7.08 13.77z'/><path d='M5.29 13.77a5.81 5.81 0 0 1 11.63 0'/><path d='M13.34 17.79h4.92a2.24 2.24 0 0 0 0.4 -4.44 3.35 3.35 0 0 0 -6.4 -0.81A2.64 2.64 0 0 0 13.34 17.79z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
