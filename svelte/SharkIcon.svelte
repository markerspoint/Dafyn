<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 13.54c2.36 -2.36 5.43 -3.54 8.5 -3.54L14.6 5.99a0.57 0.57 0 0 1 1.04 0.33l-0.33 3.92c1.65 0.47 3.07 1.42 4.01 2.6L20.5 11.18v5.67l-1.18 -1.65C17.43 17.09 14.84 18.27 11.53 18.27 8.46 18.27 5.63 16.38 3.5 13.54z'/><path d='M9.88 12.6v2.36M12.71 12.6v2.36'/><path d='M7.28 12.84v0.01'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.88 12.6v2.36M12.71 12.6v2.36'/><path d='M7.28 12.84v0.01'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 13.54c2.36 -2.36 5.43 -3.54 8.5 -3.54L14.6 5.99a0.57 0.57 0 0 1 1.04 0.33l-0.33 3.92c1.65 0.47 3.07 1.42 4.01 2.6L20.5 11.18v5.67l-1.18 -1.65C17.43 17.09 14.84 18.27 11.53 18.27 8.46 18.27 5.63 16.38 3.5 13.54z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 13.54c2.36 -2.36 5.43 -3.54 8.5 -3.54L14.6 5.99a0.57 0.57 0 0 1 1.04 0.33l-0.33 3.92c1.65 0.47 3.07 1.42 4.01 2.6L20.5 11.18v5.67l-1.18 -1.65C17.43 17.09 14.84 18.27 11.53 18.27 8.46 18.27 5.63 16.38 3.5 13.54z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 13.54c2.36 -2.36 5.43 -3.54 8.5 -3.54L14.6 5.99a0.57 0.57 0 0 1 1.04 0.33l-0.33 3.92c1.65 0.47 3.07 1.42 4.01 2.6L20.5 11.18v5.67l-1.18 -1.65C17.43 17.09 14.84 18.27 11.53 18.27 8.46 18.27 5.63 16.38 3.5 13.54z'/><path d='M9.88 12.6v2.36M12.71 12.6v2.36'/><path d='M7.28 12.84v0.01'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
