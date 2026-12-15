<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.47' y='5.8' width='15.06' height='13.95' rx='3.99'/><path d='M4.47 10.23h15.06'/><path d='M8.46 4.25v3.1M15.54 4.25v3.1'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M12 17.98s-3.1 -1.77 -3.1 -3.76a1.55 1.55 0 0 1 3.1 -0.53 1.55 1.55 0 0 1 3.1 0.53c0 1.99 -3.1 3.76 -3.1 3.76z'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='4.47' y='5.8' width='15.06' height='13.95' rx='3.99'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.47 10.23h15.06' stroke-width='1.5'/><path d='M8.46 4.25v3.1M15.54 4.25v3.1' stroke-width='3.75'/><path d='M12 17.98s-3.1 -1.77 -3.1 -3.76a1.55 1.55 0 0 1 3.1 -0.53 1.55 1.55 0 0 1 3.1 0.53c0 1.99 -3.1 3.76 -3.1 3.76z' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.47' y='5.8' width='15.06' height='13.95' rx='3.99'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.46 4.25v3.1M15.54 4.25v3.1'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.47' y='5.8' width='15.06' height='13.95' rx='3.99'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.47' y='5.8' width='15.06' height='13.95' rx='3.99'/><path d='M4.47 10.23h15.06'/><path d='M8.46 4.25v3.1M15.54 4.25v3.1'/><path d='M12 17.98s-3.1 -1.77 -3.1 -3.76a1.55 1.55 0 0 1 3.1 -0.53 1.55 1.55 0 0 1 3.1 0.53c0 1.99 -3.1 3.76 -3.1 3.76z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
