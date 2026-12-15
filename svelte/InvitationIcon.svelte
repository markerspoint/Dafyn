<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.53 12V6.07a1.82 1.82 0 0 1 1.82 -1.82h7.29a1.82 1.82 0 0 1 1.82 1.82V12'/><path d='M4.25 10.63L12 15.65l7.75 -5.01V17.47a2.28 2.28 0 0 1 -2.28 2.28H6.53A2.28 2.28 0 0 1 4.25 17.47z'/><path d='M9.49 7.44h5.01M9.49 10.18h2.74'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.49 7.44h5.01M9.49 10.18h2.74' stroke-width='1.6'/><path d='M4.25 10.63L12 15.65l7.75 -5.01V17.47a2.28 2.28 0 0 1 -2.28 2.28H6.53A2.28 2.28 0 0 1 4.25 17.47z' stroke-width='4' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.53' y='4.25' width='10.94' height='10.94' rx='1.82'/><path d='M4.25 10.63L12 15.65l7.75 -5.01V17.47a2.28 2.28 0 0 1 -2.28 2.28H6.53A2.28 2.28 0 0 1 4.25 17.47z'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 10.63L12 15.65l7.75 -5.01V17.47a2.28 2.28 0 0 1 -2.28 2.28H6.53A2.28 2.28 0 0 1 4.25 17.47z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='6.53' y='4.25' width='10.94' height='10.94' rx='1.82'/><path d='M4.25 10.63L12 15.65l7.75 -5.01V17.47a2.28 2.28 0 0 1 -2.28 2.28H6.53A2.28 2.28 0 0 1 4.25 17.47z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.53 12V6.07a1.82 1.82 0 0 1 1.82 -1.82h7.29a1.82 1.82 0 0 1 1.82 1.82V12'/><path d='M4.25 10.63L12 15.65l7.75 -5.01V17.47a2.28 2.28 0 0 1 -2.28 2.28H6.53A2.28 2.28 0 0 1 4.25 17.47z'/><path d='M9.49 7.44h5.01M9.49 10.18h2.74'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
