<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='8.99' width='11.62' height='10.33' rx='3.01'/><path d='M7.69 8.99V7.48A2.8 2.8 0 0 1 10.49 4.68h6.46A2.8 2.8 0 0 1 19.75 7.48v5.6a2.8 2.8 0 0 1 -2.8 2.8H15.88'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M7.69 12.86h4.74M7.69 15.88h4.74'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='4.25' y='8.99' width='11.62' height='10.33' rx='3.01'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.69 12.86h4.74M7.69 15.88h4.74'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='8.99' width='11.62' height='10.33' rx='3.01'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.69 8.99V7.48A2.8 2.8 0 0 1 10.49 4.68h6.46A2.8 2.8 0 0 1 19.75 7.48v5.6a2.8 2.8 0 0 1 -2.8 2.8H15.88'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.25' y='8.99' width='11.62' height='10.33' rx='3.01'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='8.99' width='11.62' height='10.33' rx='3.01'/><path d='M7.69 8.99V7.48A2.8 2.8 0 0 1 10.49 4.68h6.46A2.8 2.8 0 0 1 19.75 7.48v5.6a2.8 2.8 0 0 1 -2.8 2.8H15.88'/><path d='M7.69 12.86h4.74M7.69 15.88h4.74'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
