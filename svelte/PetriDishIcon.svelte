<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 9.88v4.25a8.5 5 0 0 0 17 0V9.88a8.5 5 0 0 0 -17 0z'/><path d='M3.5 9.88a8.5 5 0 0 0 17 0'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><circle cx='9.5' cy='9.38' r='1.1' style='fill:var(--dafyn-secondary,currentColor)'/><circle cx='14' cy='8.13' r='0.75' style='fill:var(--dafyn-secondary,currentColor)'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M3.5 9.88v4.25a8.5 5 0 0 0 17 0V9.88a8.5 5 0 0 0 -17 0z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 9.88a8.5 5 0 0 0 17 0' stroke-width='1.6'/><circle cx='9.5' cy='9.38' r='1.4' fill='black'/><circle cx='14' cy='8.13' r='1.05' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 9.88v4.25a8.5 5 0 0 0 17 0V9.88a8.5 5 0 0 0 -17 0z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 9.88v4.25a8.5 5 0 0 0 17 0V9.88a8.5 5 0 0 0 -17 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 9.88v4.25a8.5 5 0 0 0 17 0V9.88a8.5 5 0 0 0 -17 0z'/><path d='M3.5 9.88a8.5 5 0 0 0 17 0'/><circle cx='9.5' cy='9.38' r='1.1' fill='currentColor'/><circle cx='14' cy='8.13' r='0.75' fill='currentColor'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
