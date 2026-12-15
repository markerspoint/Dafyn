<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 3.9h1.36c0.75 0 1.36 0.56 1.46 1.27l0.19 1.32L7.26 13.86c0.09 0.85 0.8 1.46 1.69 1.46h8.69c0.8 0 1.5 -0.56 1.64 -1.36L20.46 8.17c0.19 -0.89 -0.47 -1.69 -1.36 -1.69H6.17'/><circle cx='9.37' cy='18.93' r='1.17' fill='currentColor'/><circle cx='17.12' cy='18.93' r='1.17' fill='currentColor'/><path d='M13.36 8.36v4.46M11.16 10.62h4.42'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.36 8.36v4.46M11.16 10.62h4.42' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.17 6.48h13.11c0.89 0 1.55 0.8 1.36 1.69l-1.17 5.78a1.69 1.69 0 0 1 -1.64 1.36H8.95a1.69 1.69 0 0 1 -1.69 -1.46z'/><circle cx='9.37' cy='18.93' r='1.17'/><circle cx='17.12' cy='18.93' r='1.17'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 3.9h1.36c0.75 0 1.36 0.56 1.46 1.27l0.19 1.32'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.17 6.48h13.11c0.89 0 1.55 0.8 1.36 1.69l-1.17 5.78a1.69 1.69 0 0 1 -1.64 1.36H8.95a1.69 1.69 0 0 1 -1.69 -1.46z'/><circle cx='9.37' cy='18.93' r='1.17'/><circle cx='17.12' cy='18.93' r='1.17'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 3.9h1.36c0.75 0 1.36 0.56 1.46 1.27l0.19 1.32L7.26 13.86c0.09 0.85 0.8 1.46 1.69 1.46h8.69c0.8 0 1.5 -0.56 1.64 -1.36L20.46 8.17c0.19 -0.89 -0.47 -1.69 -1.36 -1.69H6.17'/><circle cx='9.37' cy='18.93' r='1.17' fill='currentColor'/><circle cx='17.12' cy='18.93' r='1.17' fill='currentColor'/><path d='M13.36 8.36v4.46M11.16 10.62h4.42'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
