<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='8.55' cy='6.21' r='2.71'/><path d='M3.62 20.5V19.02a5.42 5.42 0 0 1 5.42 -5.42h1.48'/><rect x='11.51' y='11.13' width='8.87' height='9.36' rx='1.97'/><path d='M15.94 11.13v2.96'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><circle cx='8.55' cy='6.21' r='2.71'/><path d='M3.62 20.5V19.02a5.42 5.42 0 0 1 5.42 -5.42h2.46v6.9z'/><rect x='11.51' y='11.13' width='8.87' height='9.36' rx='1.97'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.78 13.11v7.88' stroke-width='1.5'/><path d='M15.94 11.63v2.46' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='8.55' cy='6.21' r='2.71'/><path d='M3.62 20.5V19.02a5.42 5.42 0 0 1 5.42 -5.42h2.46v6.9z'/><rect x='11.51' y='11.13' width='8.87' height='9.36' rx='1.97'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='8.55' cy='6.21' r='2.71'/><path d='M3.62 20.5V19.02a5.42 5.42 0 0 1 5.42 -5.42h2.46v6.9z'/><rect x='11.51' y='11.13' width='8.87' height='9.36' rx='1.97'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='8.55' cy='6.21' r='2.71'/><path d='M3.62 20.5V19.02a5.42 5.42 0 0 1 5.42 -5.42h1.48'/><rect x='11.51' y='11.13' width='8.87' height='9.36' rx='1.97'/><path d='M15.94 11.13v2.96'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
