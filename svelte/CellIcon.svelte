<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.25 3.5c4.75 0 8.25 3.5 8.25 8.25 0 5-3.75 8.75-8.75 8.75-4.75 0-8.25-3.5-8.25-8.25S7.25 3.5 12.25 3.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><circle cx='13.25' cy='11' r='3'/><circle cx='8.25' cy='15.75' r='1.1' style='fill:var(--dafyn-secondary,currentColor)'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M12.25 3.5c4.75 0 8.25 3.5 8.25 8.25 0 5-3.75 8.75-8.75 8.75-4.75 0-8.25-3.5-8.25-8.25S7.25 3.5 12.25 3.5z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='13.25' cy='11' r='3'/><circle cx='8.25' cy='15.75' r='1.4' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.25 3.5c4.75 0 8.25 3.5 8.25 8.25 0 5-3.75 8.75-8.75 8.75-4.75 0-8.25-3.5-8.25-8.25S7.25 3.5 12.25 3.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12.25 3.5c4.75 0 8.25 3.5 8.25 8.25 0 5-3.75 8.75-8.75 8.75-4.75 0-8.25-3.5-8.25-8.25S7.25 3.5 12.25 3.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.25 3.5c4.75 0 8.25 3.5 8.25 8.25 0 5-3.75 8.75-8.75 8.75-4.75 0-8.25-3.5-8.25-8.25S7.25 3.5 12.25 3.5z'/><circle cx='13.25' cy='11' r='3'/><circle cx='8.25' cy='15.75' r='1.1' fill='currentColor'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
