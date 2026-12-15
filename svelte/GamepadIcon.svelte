<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.29 6.96h7.42a4.12 4.12 0 0 1 4.04 3.3l0.7 3.92a2.39 2.39 0 0 1 -4.16 2.02L14.89 14.8h-5.77l-1.4 1.4a2.39 2.39 0 0 1 -4.16 -2.02L4.25 10.26a4.12 4.12 0 0 1 4.04 -3.3z'/><path d='M7.67 10.88h2.47M8.91 9.64v2.47'/><circle cx='14.68' cy='9.93' r='0.87' fill='currentColor' stroke='none'/><circle cx='16.21' cy='11.83' r='0.87' fill='currentColor' stroke='none'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.67 10.88h2.47M8.91 9.64v2.47' stroke-width='1.8'/><circle cx='14.68' cy='9.93' r='0.99' fill='black' stroke='none'/><circle cx='16.21' cy='11.83' r='0.99' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.29 6.96h7.42a4.12 4.12 0 0 1 4.04 3.3l0.7 3.92a2.39 2.39 0 0 1 -4.16 2.02L14.89 14.8h-5.77l-1.4 1.4a2.39 2.39 0 0 1 -4.16 -2.02L4.25 10.26a4.12 4.12 0 0 1 4.04 -3.3z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M8.29 6.96h7.42a4.12 4.12 0 0 1 4.04 3.3l0.7 3.92a2.39 2.39 0 0 1 -4.16 2.02L14.89 14.8h-5.77l-1.4 1.4a2.39 2.39 0 0 1 -4.16 -2.02L4.25 10.26a4.12 4.12 0 0 1 4.04 -3.3z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.29 6.96h7.42a4.12 4.12 0 0 1 4.04 3.3l0.7 3.92a2.39 2.39 0 0 1 -4.16 2.02L14.89 14.8h-5.77l-1.4 1.4a2.39 2.39 0 0 1 -4.16 -2.02L4.25 10.26a4.12 4.12 0 0 1 4.04 -3.3z'/><path d='M7.67 10.88h2.47M8.91 9.64v2.47'/><circle cx='14.68' cy='9.93' r='0.87' fill='currentColor' stroke='none'/><circle cx='16.21' cy='11.83' r='0.87' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
