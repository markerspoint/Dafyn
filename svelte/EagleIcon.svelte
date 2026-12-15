<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.12 20.38c-0.75 -3.25 -1.25 -6.5 -1.25 -10A6.75 6.75 0 0 0 12.12 3.63 7.5 7.5 0 0 0 5.87 6.88C4.62 7.63 3.87 8.88 3.87 10.88c0.5 -0.75 1.25 -1 2 -1h3.5c0.75 1.5 1.25 3.5 1 6.25L9.87 20.38z'/><path d='M6.12 7.13c1.5 0.25 2.75 1.25 3.25 2.75'/><path d='M12.62 7.88v0.01'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.12 7.13c1.5 0.25 2.75 1.25 3.25 2.75'/><path d='M12.62 7.88v0.01'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.12 20.38c-0.75 -3.25 -1.25 -6.5 -1.25 -10A6.75 6.75 0 0 0 12.12 3.63 7.5 7.5 0 0 0 5.87 6.88C4.62 7.63 3.87 8.88 3.87 10.88c0.5 -0.75 1.25 -1 2 -1h3.5c0.75 1.5 1.25 3.5 1 6.25L9.87 20.38z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M20.12 20.38c-0.75 -3.25 -1.25 -6.5 -1.25 -10A6.75 6.75 0 0 0 12.12 3.63 7.5 7.5 0 0 0 5.87 6.88C4.62 7.63 3.87 8.88 3.87 10.88c0.5 -0.75 1.25 -1 2 -1h3.5c0.75 1.5 1.25 3.5 1 6.25L9.87 20.38z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.12 20.38c-0.75 -3.25 -1.25 -6.5 -1.25 -10A6.75 6.75 0 0 0 12.12 3.63 7.5 7.5 0 0 0 5.87 6.88C4.62 7.63 3.87 8.88 3.87 10.88c0.5 -0.75 1.25 -1 2 -1h3.5c0.75 1.5 1.25 3.5 1 6.25L9.87 20.38z'/><path d='M6.12 7.13c1.5 0.25 2.75 1.25 3.25 2.75'/><path d='M12.62 7.88v0.01'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
