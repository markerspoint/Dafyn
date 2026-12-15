<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.88 9.72a1.82 1.82 0 0 1 1.82 -1.82h5.7a1.82 1.82 0 0 1 1.28 0.55l1.23 1.28V18.38a1.37 1.37 0 0 1 -1.37 1.37H8.7a1.82 1.82 0 0 1 -1.82 -1.82z'/><path d='M9.15 4.25h5.47M11.89 4.25v3.65M6.88 12.46H4.37v4.1H6.88M16.9 11.54h1.37l1.37 -1.37v6.84L18.27 15.65h-1.37'/><path d='M12.35 10.63l-1.82 3.19h2.74l-1.82 3.19'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.35 10.63l-1.82 3.19h2.74l-1.82 3.19' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.88 9.72a1.82 1.82 0 0 1 1.82 -1.82h5.7a1.82 1.82 0 0 1 1.28 0.55l1.23 1.28V18.38a1.37 1.37 0 0 1 -1.37 1.37H8.7a1.82 1.82 0 0 1 -1.82 -1.82z'/><rect x='9.15' y='4.25' width='5.47' height='1.82' rx='0.91'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.15 4.25h5.47M11.89 4.25v3.65M6.88 12.46H4.37v4.1H6.88M16.9 11.54h1.37l1.37 -1.37v6.84L18.27 15.65h-1.37'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.88 9.72a1.82 1.82 0 0 1 1.82 -1.82h5.7a1.82 1.82 0 0 1 1.28 0.55l1.23 1.28V18.38a1.37 1.37 0 0 1 -1.37 1.37H8.7a1.82 1.82 0 0 1 -1.82 -1.82z'/><rect x='9.15' y='4.25' width='5.47' height='1.82' rx='0.91'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.88 9.72a1.82 1.82 0 0 1 1.82 -1.82h5.7a1.82 1.82 0 0 1 1.28 0.55l1.23 1.28V18.38a1.37 1.37 0 0 1 -1.37 1.37H8.7a1.82 1.82 0 0 1 -1.82 -1.82z'/><path d='M9.15 4.25h5.47M11.89 4.25v3.65M6.88 12.46H4.37v4.1H6.88M16.9 11.54h1.37l1.37 -1.37v6.84L18.27 15.65h-1.37'/><path d='M12.35 10.63l-1.82 3.19h2.74l-1.82 3.19'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
