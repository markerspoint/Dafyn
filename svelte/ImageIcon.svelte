<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='4.25' width='15.5' height='15.5' rx='4.56'/><path d='M5.16 17.24l4.01 -3.83a1.46 1.46 0 0 1 2.01 0l4.92 4.74M14.05 15.65l1.32 -1.23a1.46 1.46 0 0 1 2.01 0l2.14 2.01'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><circle cx='9.26' cy='9.04' r='1.6'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='4.25' y='4.25' width='15.5' height='15.5' rx='4.56'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.26' cy='9.04' r='1.6' fill='black'/><path d='M5.16 17.24l4.01 -3.83a1.46 1.46 0 0 1 2.01 0l4.92 4.74M14.05 15.65l1.32 -1.23a1.46 1.46 0 0 1 2.01 0l2.14 2.01'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='4.25' width='15.5' height='15.5' rx='4.56'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.25' y='4.25' width='15.5' height='15.5' rx='4.56'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='4.25' width='15.5' height='15.5' rx='4.56'/><circle cx='9.26' cy='9.04' r='1.6'/><path d='M5.16 17.24l4.01 -3.83a1.46 1.46 0 0 1 2.01 0l4.92 4.74M14.05 15.65l1.32 -1.23a1.46 1.46 0 0 1 2.01 0l2.14 2.01'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
