<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='6.03' width='17' height='9.19' rx='2.3'/><path d='M6.95 15.22v2.76M10.16 15.22v2.76M13.84 15.22v2.76M17.05 15.22v2.76'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><rect x='6.72' y='9.01' width='3.91' height='3.22' rx='0.92'/><rect x='13.38' y='9.01' width='3.91' height='3.22' rx='0.92'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='3.5' y='6.03' width='17' height='9.19' rx='2.3'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.72' y='9.01' width='3.91' height='3.22' rx='0.92' fill='black'/><rect x='13.38' y='9.01' width='3.91' height='3.22' rx='0.92' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='6.03' width='17' height='9.19' rx='2.3'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.95 15.22v2.76M10.16 15.22v2.76M13.84 15.22v2.76M17.05 15.22v2.76'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='6.03' width='17' height='9.19' rx='2.3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='6.03' width='17' height='9.19' rx='2.3'/><path d='M6.95 15.22v2.76M10.16 15.22v2.76M13.84 15.22v2.76M17.05 15.22v2.76'/><rect x='6.72' y='9.01' width='3.91' height='3.22' rx='0.92'/><rect x='13.38' y='9.01' width='3.91' height='3.22' rx='0.92'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
