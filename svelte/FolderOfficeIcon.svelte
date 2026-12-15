<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 12.43V7.48A2.37 2.37 0 0 1 6.62 5.11h2.5a1.72 1.72 0 0 1 1.25 0.52l0.99 0.99h5.98A2.37 2.37 0 0 1 19.75 8.99v3.44'/><rect x='4.25' y='9.85' width='15.5' height='9.04' rx='2.58'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M9.85 14.58h4.31'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M4.25 12.43V7.48A2.37 2.37 0 0 1 6.62 5.11h2.5a1.72 1.72 0 0 1 1.25 0.52l0.99 0.99h5.98A2.37 2.37 0 0 1 19.75 8.99v3.44z'/><rect x='4.25' y='9.85' width='15.5' height='9.04' rx='2.58'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.4 9.85h11.19' stroke-width='1.5'/><path d='M9.85 14.58h4.31'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 12.43V7.48A2.37 2.37 0 0 1 6.62 5.11h2.5a1.72 1.72 0 0 1 1.25 0.52l0.99 0.99h5.98A2.37 2.37 0 0 1 19.75 8.99v3.44z'/><rect x='4.25' y='9.85' width='15.5' height='9.04' rx='2.58'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.25 12.43V7.48A2.37 2.37 0 0 1 6.62 5.11h2.5a1.72 1.72 0 0 1 1.25 0.52l0.99 0.99h5.98A2.37 2.37 0 0 1 19.75 8.99v3.44z'/><rect x='4.25' y='9.85' width='15.5' height='9.04' rx='2.58'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 12.43V7.48A2.37 2.37 0 0 1 6.62 5.11h2.5a1.72 1.72 0 0 1 1.25 0.52l0.99 0.99h5.98A2.37 2.37 0 0 1 19.75 8.99v3.44'/><rect x='4.25' y='9.85' width='15.5' height='9.04' rx='2.58'/><path d='M9.85 14.58h4.31'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
