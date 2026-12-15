<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.2 20.5h-2.87a3.59 3.59 0 0 1 -3.59 -3.59V7.09A3.59 3.59 0 0 1 7.33 3.5h5.27a3.59 3.59 0 0 1 3.59 3.59V9.01'/><circle cx='15.47' cy='14.99' r='3.35'/><path d='M7.33 8.29h5.27M7.33 11.64h2.87'/><path d='M17.87 17.39l2.39 2.39'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.33 8.29h5.27M7.33 11.64h2.87'/><circle cx='15.47' cy='14.99' r='3.35' stroke-width='5' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.74' y='3.5' width='12.45' height='17' rx='3.59'/><circle cx='15.47' cy='14.99' r='3.35'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='15.47' cy='14.99' r='3.35'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.87 17.39l2.39 2.39'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.74' y='3.5' width='12.45' height='17' rx='3.59'/><circle cx='15.47' cy='14.99' r='3.35'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.2 20.5h-2.87a3.59 3.59 0 0 1 -3.59 -3.59V7.09A3.59 3.59 0 0 1 7.33 3.5h5.27a3.59 3.59 0 0 1 3.59 3.59V9.01'/><circle cx='15.47' cy='14.99' r='3.35'/><path d='M7.33 8.29h5.27M7.33 11.64h2.87'/><path d='M17.87 17.39l2.39 2.39'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
