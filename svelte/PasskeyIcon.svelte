<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='8.93' cy='7.87' r='3.54'/><path d='M3.5 19.68a5.43 5.43 0 0 1 10.86 0z'/><circle cx='17.67' cy='7.87' r='2.83'/><path d='M17.67 10.71v8.74M17.67 15.9h2.12'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><circle cx='17.67' cy='7.87' r='0.85' style='fill:var(--dafyn-secondary,currentColor)' stroke='none'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><circle cx='8.93' cy='7.87' r='3.54'/><path d='M3.5 19.68a5.43 5.43 0 0 1 10.86 0z'/><circle cx='17.67' cy='7.87' r='2.83'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='17.67' cy='7.87' r='1.13' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='8.93' cy='7.87' r='3.54'/><path d='M3.5 19.68a5.43 5.43 0 0 1 10.86 0z'/><circle cx='17.67' cy='7.87' r='2.83'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.67 10.71v8.74M17.67 15.9h2.12'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='8.93' cy='7.87' r='3.54'/><path d='M3.5 19.68a5.43 5.43 0 0 1 10.86 0z'/><circle cx='17.67' cy='7.87' r='2.83'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='8.93' cy='7.87' r='3.54'/><path d='M3.5 19.68a5.43 5.43 0 0 1 10.86 0z'/><circle cx='17.67' cy='7.87' r='2.83'/><path d='M17.67 10.71v8.74M17.67 15.9h2.12'/><circle cx='17.67' cy='7.87' r='0.85' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
