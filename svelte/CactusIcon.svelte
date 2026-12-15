<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.57 20.5V16.13H7.63A2.43 2.43 0 0 1 5.2 13.7V9.81a1.46 1.46 0 0 1 2.91 0V13.21h1.46V5.93a2.43 2.43 0 0 1 4.86 0V12.24H15.89V7.87a1.46 1.46 0 0 1 2.91 0V12.24a2.43 2.43 0 0 1 -2.43 2.43h-1.94v5.83z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M12 7.87v10.2'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M9.57 20.5V16.13H7.63A2.43 2.43 0 0 1 5.2 13.7V9.81a1.46 1.46 0 0 1 2.91 0V13.21h1.46V5.93a2.43 2.43 0 0 1 4.86 0V12.24H15.89V7.87a1.46 1.46 0 0 1 2.91 0V12.24a2.43 2.43 0 0 1 -2.43 2.43h-1.94v5.83z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 7.87v10.2' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.57 20.5V16.13H7.63A2.43 2.43 0 0 1 5.2 13.7V9.81a1.46 1.46 0 0 1 2.91 0V13.21h1.46V5.93a2.43 2.43 0 0 1 4.86 0V12.24H15.89V7.87a1.46 1.46 0 0 1 2.91 0V12.24a2.43 2.43 0 0 1 -2.43 2.43h-1.94v5.83z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M9.57 20.5V16.13H7.63A2.43 2.43 0 0 1 5.2 13.7V9.81a1.46 1.46 0 0 1 2.91 0V13.21h1.46V5.93a2.43 2.43 0 0 1 4.86 0V12.24H15.89V7.87a1.46 1.46 0 0 1 2.91 0V12.24a2.43 2.43 0 0 1 -2.43 2.43h-1.94v5.83z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.57 20.5V16.13H7.63A2.43 2.43 0 0 1 5.2 13.7V9.81a1.46 1.46 0 0 1 2.91 0V13.21h1.46V5.93a2.43 2.43 0 0 1 4.86 0V12.24H15.89V7.87a1.46 1.46 0 0 1 2.91 0V12.24a2.43 2.43 0 0 1 -2.43 2.43h-1.94v5.83z'/><path d='M12 7.87v10.2'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
