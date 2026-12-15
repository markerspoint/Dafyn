<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.36' y='4.25' width='9.3' height='15.5' rx='2.44'/><path d='M14.66 10.45h0.89a1.33 1.33 0 0 1 1.33 1.33v4.43a1.33 1.33 0 0 0 2.66 0V8.9l-1.99 -2.21'/><path d='M4.48 19.75h11.07'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M10.9 7.35 8.68 11.78h3.1l-1.55 3.99'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='5.36' y='4.25' width='9.3' height='15.5' rx='2.44'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.9 7.35 8.68 11.78h3.1l-1.55 3.99' stroke-width='2'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.36' y='4.25' width='9.3' height='15.5' rx='2.44'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.66 10.45h0.89a1.33 1.33 0 0 1 1.33 1.33v4.43a1.33 1.33 0 0 0 2.66 0V8.9l-1.99 -2.21'/><path d='M4.48 19.75h11.07'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='5.36' y='4.25' width='9.3' height='15.5' rx='2.44'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.36' y='4.25' width='9.3' height='15.5' rx='2.44'/><path d='M10.9 7.35 8.68 11.78h3.1l-1.55 3.99'/><path d='M14.66 10.45h0.89a1.33 1.33 0 0 1 1.33 1.33v4.43a1.33 1.33 0 0 0 2.66 0V8.9l-1.99 -2.21'/><path d='M4.48 19.75h11.07'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
