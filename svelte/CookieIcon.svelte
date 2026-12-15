<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.46 4.24A8.5 8.5 0 1 0 19.99 9.12A3.64 3.64 0 0 1 15.46 4.24z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><circle cx='8.6' cy='9.57' r='0.58' style='fill:var(--dafyn-secondary,currentColor)' stroke='none'/><circle cx='12.97' cy='14.43' r='0.58' style='fill:var(--dafyn-secondary,currentColor)' stroke='none'/><circle cx='8.11' cy='15.16' r='0.58' style='fill:var(--dafyn-secondary,currentColor)' stroke='none'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M15.46 4.24A8.5 8.5 0 1 0 19.99 9.12A3.64 3.64 0 0 1 15.46 4.24z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='8.6' cy='9.57' r='1.07' fill='black' stroke='none'/><circle cx='12.97' cy='14.43' r='1.07' fill='black' stroke='none'/><circle cx='8.11' cy='15.16' r='1.07' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.46 4.24A8.5 8.5 0 1 0 19.99 9.12A3.64 3.64 0 0 1 15.46 4.24z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M15.46 4.24A8.5 8.5 0 1 0 19.99 9.12A3.64 3.64 0 0 1 15.46 4.24z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.46 4.24A8.5 8.5 0 1 0 19.99 9.12A3.64 3.64 0 0 1 15.46 4.24z'/><circle cx='8.6' cy='9.57' r='0.58' fill='currentColor' stroke='none'/><circle cx='12.97' cy='14.43' r='0.58' fill='currentColor' stroke='none'/><circle cx='8.11' cy='15.16' r='0.58' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
