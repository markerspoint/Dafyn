<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 7.44a3.19 3.19 0 0 1 3.19 -3.19h7.84a1.82 1.82 0 0 1 1.28 0.55l2.64 2.64a1.82 1.82 0 0 1 0.55 1.28V16.56a3.19 3.19 0 0 1 -3.19 3.19H7.44A3.19 3.19 0 0 1 4.25 16.56z'/><path d='M7.9 19.75v-3.65a1.37 1.37 0 0 1 1.37 -1.37h5.47a1.37 1.37 0 0 1 1.37 1.37v3.65'/><path d='M8.35 4.25v2.51a1.14 1.14 0 0 0 1.14 1.14h4.1A1.14 1.14 0 0 0 14.74 6.76V4.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.9 19.75v-3.65a1.37 1.37 0 0 1 1.37 -1.37h5.47a1.37 1.37 0 0 1 1.37 1.37v3.65z' fill='black'/><path d='M8.35 4.25v2.51a1.14 1.14 0 0 0 1.14 1.14h4.1A1.14 1.14 0 0 0 14.74 6.76V4.25'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 7.44a3.19 3.19 0 0 1 3.19 -3.19h7.84a1.82 1.82 0 0 1 1.28 0.55l2.64 2.64a1.82 1.82 0 0 1 0.55 1.28V16.56a3.19 3.19 0 0 1 -3.19 3.19H7.44A3.19 3.19 0 0 1 4.25 16.56z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.25 7.44a3.19 3.19 0 0 1 3.19 -3.19h7.84a1.82 1.82 0 0 1 1.28 0.55l2.64 2.64a1.82 1.82 0 0 1 0.55 1.28V16.56a3.19 3.19 0 0 1 -3.19 3.19H7.44A3.19 3.19 0 0 1 4.25 16.56z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 7.44a3.19 3.19 0 0 1 3.19 -3.19h7.84a1.82 1.82 0 0 1 1.28 0.55l2.64 2.64a1.82 1.82 0 0 1 0.55 1.28V16.56a3.19 3.19 0 0 1 -3.19 3.19H7.44A3.19 3.19 0 0 1 4.25 16.56z'/><path d='M7.9 19.75v-3.65a1.37 1.37 0 0 1 1.37 -1.37h5.47a1.37 1.37 0 0 1 1.37 1.37v3.65'/><path d='M8.35 4.25v2.51a1.14 1.14 0 0 0 1.14 1.14h4.1A1.14 1.14 0 0 0 14.74 6.76V4.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
