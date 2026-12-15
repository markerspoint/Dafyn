<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.88 18.85V13.32L7.44 5.16 12 11.88 16.56 5.16 21.12 13.32V18.85z'/><path d='M12 12.36c-1.44 1.92 1.44 4.08 -0.24 6.48'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M3.5 18.38V13.23L7.75 5.63 12 11.89 16.25 5.63 20.5 13.23V18.38z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 12.34c-1.34 1.79 1.34 3.8 -0.22 6.04' stroke-width='1'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 18.38V13.23L7.75 5.63 12 11.89 16.25 5.63 20.5 13.23V18.38z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M2.88 18.85V13.32L7.44 5.16 12 11.88 16.56 5.16 21.12 13.32V18.85z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.88 18.85V13.32L7.44 5.16 12 11.88 16.56 5.16 21.12 13.32V18.85z'/><path d='M12 12.36c-1.44 1.92 1.44 4.08 -0.24 6.48'/></g>", "color": "<g fill=\"#ffffff\" stroke=\"none\"><path d='M3.5 18.38V13.23L7.75 5.63 12 11.89 16.25 5.63 20.5 13.23V18.38z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 12.34c-1.34 1.79 1.34 3.8 -0.22 6.04' stroke-width='1'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"#0ea5e9\" stroke=\"#0ea5e9\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 18.38V13.23L7.75 5.63 12 11.89 16.25 5.63 20.5 13.23V18.38z'/></g></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
