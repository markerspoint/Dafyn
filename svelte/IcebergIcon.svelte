<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.99 4.17 12.67 7.08 14.91 5.74 17.14 9.99 18.71 14.46 15.13 19.83H8.87L5.29 14.46 7.08 9.99z'/><path d='M3.5 9.99h17'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M9.99 4.17 12.67 7.08 14.91 5.74 17.14 9.99 18.71 14.46 15.13 19.83H8.87L5.29 14.46 7.08 9.99z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.74 9.99h12.53' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.99 4.17 12.67 7.08 14.91 5.74 17.14 9.99 18.71 14.46 15.13 19.83H8.87L5.29 14.46 7.08 9.99z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 9.99h2.24M18.26 9.99h2.24'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M9.99 4.17 12.67 7.08 14.91 5.74 17.14 9.99 18.71 14.46 15.13 19.83H8.87L5.29 14.46 7.08 9.99z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.99 4.17 12.67 7.08 14.91 5.74 17.14 9.99 18.71 14.46 15.13 19.83H8.87L5.29 14.46 7.08 9.99z'/><path d='M3.5 9.99h17'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
