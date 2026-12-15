<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='9.81' y='3.5' width='10.69' height='9.23' rx='2.67'/><circle cx='6.17' cy='9.33' r='1.94'/><path d='M3.5 20.5v-3.89a2.67 2.67 0 0 1 5.34 0v3.89'/><path d='M8.84 15.16l3.64 -3.16'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M13.21 6.9h4.37M13.21 9.57h2.43'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='9.81' y='3.5' width='10.69' height='9.23' rx='2.67'/><circle cx='6.17' cy='9.33' r='1.94'/><path d='M3.5 20.5v-3.89a2.67 2.67 0 0 1 5.34 0v3.89z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.21 6.9h4.37M13.21 9.57h2.43'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='9.81' y='3.5' width='10.69' height='9.23' rx='2.67'/><circle cx='6.17' cy='9.33' r='1.94'/><path d='M3.5 20.5v-3.89a2.67 2.67 0 0 1 5.34 0v3.89z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.84 15.16l3.64 -3.16'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='9.81' y='3.5' width='10.69' height='9.23' rx='2.67'/><circle cx='6.17' cy='9.33' r='1.94'/><path d='M3.5 20.5v-3.89a2.67 2.67 0 0 1 5.34 0v3.89z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='9.81' y='3.5' width='10.69' height='9.23' rx='2.67'/><circle cx='6.17' cy='9.33' r='1.94'/><path d='M3.5 20.5v-3.89a2.67 2.67 0 0 1 5.34 0v3.89'/><path d='M8.84 15.16l3.64 -3.16'/><path d='M13.21 6.9h4.37M13.21 9.57h2.43'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
