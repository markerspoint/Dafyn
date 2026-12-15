<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.06' y='9.11' width='13.88' height='10.64' rx='3.24'/><path d='M8.76 6.79c-0.69 -0.83 0.69 -1.71 0 -2.54M12 6.79c-0.69 -0.83 0.69 -1.71 0 -2.54M15.24 6.79c-0.69 -0.83 0.69 -1.71 0 -2.54'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M8.53 12.81h6.94M8.53 16.05h6.94'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='5.06' y='9.11' width='13.88' height='10.64' rx='3.24'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.53 12.81h6.94M8.53 16.05h6.94' stroke-width='1.75'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.06' y='9.11' width='13.88' height='10.64' rx='3.24'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.76 6.79c-0.69 -0.83 0.69 -1.71 0 -2.54M12 6.79c-0.69 -0.83 0.69 -1.71 0 -2.54M15.24 6.79c-0.69 -0.83 0.69 -1.71 0 -2.54'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='5.06' y='9.11' width='13.88' height='10.64' rx='3.24'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.06' y='9.11' width='13.88' height='10.64' rx='3.24'/><path d='M8.53 12.81h6.94M8.53 16.05h6.94'/><path d='M8.76 6.79c-0.69 -0.83 0.69 -1.71 0 -2.54M12 6.79c-0.69 -0.83 0.69 -1.71 0 -2.54M15.24 6.79c-0.69 -0.83 0.69 -1.71 0 -2.54'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
