<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='5.11' width='15.5' height='13.78' rx='3.88'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M7.05 8.56v5.81M10.06 8.56v5.81M7.05 11.48h3.01'/><path d='M11.05 14.07a1.03 1.03 0 1 1 1.77 0.73L11.05 16.52h2.02'/><circle cx='15.66' cy='11.48' r='2.24'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='4.25' y='5.11' width='15.5' height='13.78' rx='3.88'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.05 8.56v5.81M10.06 8.56v5.81M7.05 11.48h3.01'/><path d='M11.05 14.07a1.03 1.03 0 1 1 1.77 0.73L11.05 16.52h2.02' stroke-width='1.6'/><circle cx='15.66' cy='11.48' r='2.24'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='5.11' width='15.5' height='13.78' rx='3.88'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.25' y='5.11' width='15.5' height='13.78' rx='3.88'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='5.11' width='15.5' height='13.78' rx='3.88'/><path d='M7.05 8.56v5.81M10.06 8.56v5.81M7.05 11.48h3.01'/><path d='M11.05 14.07a1.03 1.03 0 1 1 1.77 0.73L11.05 16.52h2.02'/><circle cx='15.66' cy='11.48' r='2.24'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
