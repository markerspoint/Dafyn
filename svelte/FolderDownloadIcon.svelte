<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8.22a3.31 3.31 0 0 1 3.31 -3.31h2.46a1.89 1.89 0 0 1 1.42 0.64l1.28 1.48H17.19A3.31 3.31 0 0 1 20.5 10.35V15.78a3.31 3.31 0 0 1 -3.31 3.31h-10.39A3.31 3.31 0 0 1 3.5 15.78z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M12 10.35v5.67M9.64 13.89 12 16.25l2.36 -2.36'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M3.5 8.22a3.31 3.31 0 0 1 3.31 -3.31h2.46a1.89 1.89 0 0 1 1.42 0.64l1.28 1.48H17.19A3.31 3.31 0 0 1 20.5 10.35V15.78a3.31 3.31 0 0 1 -3.31 3.31h-10.39A3.31 3.31 0 0 1 3.5 15.78z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 10.35v5.67M9.64 13.89 12 16.25l2.36 -2.36'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8.22a3.31 3.31 0 0 1 3.31 -3.31h2.46a1.89 1.89 0 0 1 1.42 0.64l1.28 1.48H17.19A3.31 3.31 0 0 1 20.5 10.35V15.78a3.31 3.31 0 0 1 -3.31 3.31h-10.39A3.31 3.31 0 0 1 3.5 15.78z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 8.22a3.31 3.31 0 0 1 3.31 -3.31h2.46a1.89 1.89 0 0 1 1.42 0.64l1.28 1.48H17.19A3.31 3.31 0 0 1 20.5 10.35V15.78a3.31 3.31 0 0 1 -3.31 3.31h-10.39A3.31 3.31 0 0 1 3.5 15.78z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8.22a3.31 3.31 0 0 1 3.31 -3.31h2.46a1.89 1.89 0 0 1 1.42 0.64l1.28 1.48H17.19A3.31 3.31 0 0 1 20.5 10.35V15.78a3.31 3.31 0 0 1 -3.31 3.31h-10.39A3.31 3.31 0 0 1 3.5 15.78z'/><path d='M12 10.35v5.67M9.64 13.89 12 16.25l2.36 -2.36'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
