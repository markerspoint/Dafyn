<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.57 6.49a2.99 2.99 0 0 1 2.99 -2.99h6.89A2.99 2.99 0 0 1 18.43 6.49v14.01l-2.14 -1.38-2.15 1.38-2.14 -1.38-2.14 1.38-2.15 -1.38L5.57 20.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M9.01 8.32h5.97M9.01 11.54h5.97M9.01 14.76h3.22'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M5.57 6.49a2.99 2.99 0 0 1 2.99 -2.99h6.89A2.99 2.99 0 0 1 18.43 6.49v14.01l-2.14 -1.38-2.15 1.38-2.14 -1.38-2.14 1.38-2.15 -1.38L5.57 20.5z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.01 8.32h5.97M9.01 11.54h5.97M9.01 14.76h3.22'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.57 6.49a2.99 2.99 0 0 1 2.99 -2.99h6.89A2.99 2.99 0 0 1 18.43 6.49v14.01l-2.14 -1.38-2.15 1.38-2.14 -1.38-2.14 1.38-2.15 -1.38L5.57 20.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.57 6.49a2.99 2.99 0 0 1 2.99 -2.99h6.89A2.99 2.99 0 0 1 18.43 6.49v14.01l-2.14 -1.38-2.15 1.38-2.14 -1.38-2.14 1.38-2.15 -1.38L5.57 20.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.57 6.49a2.99 2.99 0 0 1 2.99 -2.99h6.89A2.99 2.99 0 0 1 18.43 6.49v14.01l-2.14 -1.38-2.15 1.38-2.14 -1.38-2.14 1.38-2.15 -1.38L5.57 20.5z'/><path d='M9.01 8.32h5.97M9.01 11.54h5.97M9.01 14.76h3.22'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
