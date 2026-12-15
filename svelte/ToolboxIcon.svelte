<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='8.34' width='15.5' height='10.76' rx='3.01'/><path d='M8.99 8.34V6.18A1.29 1.29 0 0 1 10.28 4.89h3.44a1.29 1.29 0 0 1 1.29 1.29V8.34'/><path d='M4.25 12.21h5.81M13.94 12.21H19.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><rect x='10.49' y='10.92' width='3.01' height='2.58' rx='0.86'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='4.25' y='8.34' width='15.5' height='10.76' rx='3.01'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 12.21h5.81M13.94 12.21H19.75' stroke-width='1.6'/><rect x='10.49' y='10.92' width='3.01' height='2.58' rx='0.86' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='8.34' width='15.5' height='10.76' rx='3.01'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.99 8.34V6.18A1.29 1.29 0 0 1 10.28 4.89h3.44a1.29 1.29 0 0 1 1.29 1.29V8.34'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.25' y='8.34' width='15.5' height='10.76' rx='3.01'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='8.34' width='15.5' height='10.76' rx='3.01'/><path d='M8.99 8.34V6.18A1.29 1.29 0 0 1 10.28 4.89h3.44a1.29 1.29 0 0 1 1.29 1.29V8.34'/><path d='M4.25 12.21h5.81M13.94 12.21H19.75'/><rect x='10.49' y='10.92' width='3.01' height='2.58' rx='0.86'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
