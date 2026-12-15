<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.88 19.93C2.88 10.81 6.72 4.08 12 4.08s9.12 6.72 9.12 15.84z'/><path d='M8.16 19.93V15.61a3.84 3.84 0 0 1 7.69 0v4.33'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M3.5 19.39C3.5 10.89 7.08 4.62 12 4.62s8.5 6.26 8.5 14.76z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.42 19.39V15.36a3.58 3.58 0 0 1 7.16 0v4.03z' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 19.39C3.5 10.89 7.08 4.62 12 4.62s8.5 6.26 8.5 14.76z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M2.88 19.93C2.88 10.81 6.72 4.08 12 4.08s9.12 6.72 9.12 15.84z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.88 19.93C2.88 10.81 6.72 4.08 12 4.08s9.12 6.72 9.12 15.84z'/><path d='M8.16 19.93V15.61a3.84 3.84 0 0 1 7.69 0v4.33'/></g>", "color": "<g fill=\"#fed7aa\" stroke=\"none\"><path d='M3.5 19.39C3.5 10.89 7.08 4.62 12 4.62s8.5 6.26 8.5 14.76z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.42 19.39V15.36a3.58 3.58 0 0 1 7.16 0v4.03z' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"#f97316\" stroke=\"#f97316\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 19.39C3.5 10.89 7.08 4.62 12 4.62s8.5 6.26 8.5 14.76z'/></g></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
