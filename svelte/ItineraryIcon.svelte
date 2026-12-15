<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.07' y='4.25' width='13.87' height='15.5' rx='3.26'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><circle cx='8.74' cy='8.33' r='1.02'/><circle cx='8.74' cy='15.67' r='1.02'/><path d='M8.74 10.16v3.67'/><path d='M11.59 8.33h4.08M11.59 15.67h4.08'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='5.07' y='4.25' width='13.87' height='15.5' rx='3.26'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='8.74' cy='8.33' r='1.14' fill='black' stroke='none'/><circle cx='8.74' cy='15.67' r='1.14' fill='black' stroke='none'/><path d='M8.74 10.37v3.26' stroke-width='1.5'/><path d='M11.59 8.33h4.08M11.59 15.67h4.08'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.07' y='4.25' width='13.87' height='15.5' rx='3.26'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='5.07' y='4.25' width='13.87' height='15.5' rx='3.26'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.07' y='4.25' width='13.87' height='15.5' rx='3.26'/><circle cx='8.74' cy='8.33' r='1.02'/><circle cx='8.74' cy='15.67' r='1.02'/><path d='M8.74 10.16v3.67'/><path d='M11.59 8.33h4.08M11.59 15.67h4.08'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
