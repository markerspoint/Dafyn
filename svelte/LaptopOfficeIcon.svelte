<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.5' y='4.52' width='13.01' height='9.54' rx='2.38'/><path d='M5.5 15.36h13.01l1.82 2.73a0.87 0.87 0 0 1 -0.74 1.39H4.41a0.87 0.87 0 0 1 -0.74 -1.39z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M10.7 17.53h2.6'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='5.5' y='4.52' width='13.01' height='9.54' rx='2.38'/><path d='M5.5 15.36h13.01l1.82 2.73a0.87 0.87 0 0 1 -0.74 1.39H4.41a0.87 0.87 0 0 1 -0.74 -1.39z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.7 17.53h2.6' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.5' y='4.52' width='13.01' height='9.54' rx='2.38'/><path d='M5.5 15.36h13.01l1.82 2.73a0.87 0.87 0 0 1 -0.74 1.39H4.41a0.87 0.87 0 0 1 -0.74 -1.39z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='5.5' y='4.52' width='13.01' height='9.54' rx='2.38'/><path d='M5.5 15.36h13.01l1.82 2.73a0.87 0.87 0 0 1 -0.74 1.39H4.41a0.87 0.87 0 0 1 -0.74 -1.39z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.5' y='4.52' width='13.01' height='9.54' rx='2.38'/><path d='M5.5 15.36h13.01l1.82 2.73a0.87 0.87 0 0 1 -0.74 1.39H4.41a0.87 0.87 0 0 1 -0.74 -1.39z'/><path d='M10.7 17.53h2.6'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
